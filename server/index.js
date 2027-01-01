
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { promisify } = require('util');
const multer = require('multer');
const youtubedl = require('youtube-dl-exec');
const { exec } = require('child_process');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { SummarizerManager } = require('node-summarizer');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// --- API CONFIGURATION ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error('ERROR: GEMINI_API_KEY is missing.');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const UPLOAD_DIR = path.join(__dirname, 'uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const unlinkAsync = promisify(fs.unlink);

// --- MULTER CONFIGURATION ---
const upload = multer({
    dest: UPLOAD_DIR,
    limits: {
        fileSize: 100 * 1024 * 1024
    }
});

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// --- HEALTH CHECK ---
app.get('/', (req, res) => {
    res.json({
        status: 'success',
        message: 'LearnBridge AI Backend is running!',
        version: '2.4.0'
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

// --- GEMINI AI HELPER ---
async function callGeminiAI(prompt) {
    const modelsToTry = [
        'gemini-3-flash',
        'gemini-2.5-flash',
        'gemini-2.0-flash'
    ];

    let lastError;

    for (const modelName of modelsToTry) {
        try {
            console.log(`System: Engaging ${modelName} pipeline...`);

            const model = genAI.getGenerativeModel({
                model: modelName
            });

            const result = await model.generateContent(prompt);
            const response = await result.response;

            return response.text();

        } catch (error) {
            lastError = error;
            console.warn(
                `Engine Alert: ${modelName} failed - ${error.message}`
            );

            if (
                !error.message.includes('404') &&
                !error.message.includes('NOT_FOUND')
            ) {
                throw error;
            }
        }
    }

    throw new Error(
        `All AI model variants failed: ${lastError?.message || 'Unknown error'}`
    );
}

// --- WHISPER SPEECH-TO-TEXT HELPER ---
function runWhisperSTT(filePath) {
    return new Promise((resolve, reject) => {

        const pythonCommand =
            `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;

        exec(
            pythonCommand,
            { maxBuffer: 10 * 1024 * 1024 },
            (error, stdout, stderr) => {

                if (error) {
                    return reject(
                        new Error(`STT failed: ${stderr || error.message}`)
                    );
                }

                resolve(stdout.trim());
            }
        );
    });
}

// --- 1. LANGUAGE ASSISTANT ---
app.post('/api/chat/language-assistant', async (req, res) => {

    const { message } = req.body;

    if (!message || !message.trim()) {
        return res.status(400).json({
            error: 'Missing message.'
        });
    }

    const assistantPrompt = `
        You are the LearnBridge AI Language Assistant.

        Focus exclusively on linguistics:
        synonyms, antonyms, vocabulary and grammar.

        User Query: ${message}
    `;

    try {
        const reply = await callGeminiAI(assistantPrompt);

        res.json({ reply });

    } catch (error) {
        console.error('Assistant Error:', error.message);

        res.status(500).json({
            error: 'Neural assistant pipeline failed.'
        });
    }
});

// --- 2. TEXT SUMMARIZATION ---
app.post('/api/summarize', async (req, res) => {

    const { text, detailLevel } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({
            error: 'No text provided.'
        });
    }

    try {
        const sentenceCount =
            detailLevel === 'detailed' ? 6 :
            detailLevel === 'short' ? 2 : 3;

        const summarizer = new SummarizerManager(
            text,
            sentenceCount
        );

        const summaryObj =
            summarizer.getSummaryByFrequency();

        let summaryText = summaryObj.summary;

        if (detailLevel === 'bullets') {
            summaryText = summaryText
                .split('.')
                .map(s => s.trim())
                .filter(s => s.length > 5)
                .map(s => `• ${s}.`)
                .join('\n');
        }

        res.json({
            summary: summaryText
        });

    } catch (error) {
        console.error('Summarization Error:', error.message);

        res.status(500).json({
            error: 'Local summarization failed.'
        });
    }
});

// --- 3. TEXT TRANSLATION ---
app.post('/api/translate/document', async (req, res) => {

    const { sourceText, targetLanguage } = req.body;

    if (!sourceText || !targetLanguage) {
        return res.status(400).json({
            error: 'Source text or target language missing.'
        });
    }

    const strictPrompt = `
        Translate the following text into ${targetLanguage}.

        Output ONLY the translated text.
        Do not add labels or explanations.

        TEXT:
        ${sourceText}
    `;

    try {
        const rawText = await callGeminiAI(strictPrompt);

        const cleanOutput = rawText
            .replace(/[*:#_`]/g, '')
            .trim();

        res.json({
            translatedContent: cleanOutput
        });

    } catch (error) {
        console.error('Translation Error:', error.message);

        res.status(500).json({
            error: 'Translation mapping failed.'
        });
    }
});

// --- 4. VIDEO LOCALIZATION ---
app.post('/api/localize/video', async (req, res) => {

    const { videoUrl, targetLanguage } = req.body;

    if (!videoUrl || !targetLanguage) {
        return res.status(400).json({
            error: 'Video URL or target language missing.'
        });
    }

    const DOWNLOAD_PATH = path.join(
        UPLOAD_DIR,
        `video_${Date.now()}.mp3`
    );

    try {
        console.log(`Starting video localization: ${videoUrl}`);

        // STEP 1: Extract video audio
        await youtubedl(videoUrl, {
            output: DOWNLOAD_PATH,
            extractAudio: true,
            audioFormat: 'mp3',

            // Enable Node.js JavaScript runtime
            jsRuntimes: 'node'
        });

        // STEP 2: Whisper transcription
        if (!fs.existsSync(DOWNLOAD_PATH)) {
            throw new Error('Audio extraction did not produce a file.');
        }

        const transcribedText =
            await runWhisperSTT(DOWNLOAD_PATH);

        if (!transcribedText || !transcribedText.trim()) {
            throw new Error('No speech detected in the video.');
        }

        // STEP 3: Translation
        const translationPrompt = `
            TASK: Translate the following text into the
            NATIVE script of the language: ${targetLanguage}.

            STRICT RULES:
            1. Use the native alphabet.
            2. Do not provide transliteration.
            3. Do not add explanations.
            4. Output only translated text.

            TEXT:
            ${transcribedText}
        `;

        const translatedText =
            await callGeminiAI(translationPrompt);

        // STEP 4: Clean subtitles
        const cleanSubtitles = translatedText
            .replace(/[*#:_`]/g, '')
            .trim();

        // STEP 5: Response
        res.json({
            transcribedText,
            translatedSubtitles: cleanSubtitles
        });

    } catch (error) {
        console.error(
            'Video Localization Error:',
            error.message
        );

        res.status(500).json({
            error: `Video localization failed: ${error.message}`
        });

    } finally {
        if (fs.existsSync(DOWNLOAD_PATH)) {
            await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
        }
    }
});

// --- 5. AUDIO LOCALIZATION ---
app.post(
    '/api/localize/audio',
    upload.single('audio'),
    async (req, res) => {

        if (!req.file) {
            return res.status(400).json({
                error: 'No audio file uploaded.'
            });
        }

        const { targetLanguage } = req.body;

        try {
            if (!targetLanguage) {
                return res.status(400).json({
                    error: 'Target language missing.'
                });
            }

            console.log(
                `Starting Audio Localization: ${req.file.originalname}`
            );

            // STEP 1: Transcription
            const transcribedText =
                await runWhisperSTT(req.file.path);

            if (!transcribedText) {
                throw new Error('No speech detected in audio.');
            }

            // STEP 2: Translation
            const translationPrompt = `
                TASK: Translate the following text into
                the NATIVE script of the language: ${targetLanguage}.

                STRICT RULES:
                Use native script characters.
                Do not provide transliteration.
                Output only translated text.

                TEXT:
                ${transcribedText}
            `;

            const translatedText =
                await callGeminiAI(translationPrompt);

            const cleanOutput = translatedText
                .replace(/[*#:_`]/g, '')
                .trim();

            // STEP 3: Response
            res.json({
                transcribedText,
                translatedText: cleanOutput
            });

        } catch (error) {
            console.error(
                'Audio Localization Error:',
                error.message
            );

            res.status(500).json({
                error: `Audio localization failed: ${error.message}`
            });

        } finally {
            if (req.file) {
                await unlinkAsync(req.file.path).catch(() => {});
            }
        }
    }
);

// --- SERVER INITIALIZATION ---
app.listen(port, '0.0.0.0', () => {
    console.log(
        `LearnBridge AI Engine v2.4.0 active on port ${port}`
    );
});
