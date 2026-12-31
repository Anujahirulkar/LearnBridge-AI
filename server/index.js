// // // const express = require('express');
// // // const cors = require('cors');
// // // const fs = require('fs');
// // // const path = require('path');
// // // const { promisify } = require('util');
// // // const multer = require('multer'); 
// // // const axios = require('axios');
// // // const youtubedl = require('youtube-dl-exec');
// // // const { exec } = require('child_process'); // <<< NODE CHILD PROCESS
// // // // --- UPDATED IMPORTS (CLEANED) ---
// // // const { GoogleGenAI } = require('@google/genai');
// // // // Removed: TranslationServiceClient, OpenAI, Murf dependencies
// // // require('dotenv').config();

// // // const app = express();
// // // const port = process.env.PORT || 5000;

// // // // --- API Key Configuration ---
// // // const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// // // // Removed all other API keys (OpenAI, Murf, Duplud)

// // // // --- Initialize Clients ---
// // // const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
// // // const GEMINI_MODEL = 'gemini-2.5-flash'; 
// // // // Removed: openai client initialization

// // // // Multer and File Utilities
// // // const upload = multer({ dest: 'uploads/' });
// // // const writeFileAsync = promisify(fs.writeFile);
// // // const unlinkAsync = promisify(fs.unlink);
// // // const readFileAsync = promisify(fs.readFile);

// // // // Middleware
// // // app.use(cors()); 
// // // app.use(express.json()); 


// // // // --- GEMINI TRANSLATION HELPER (Used for ALL Translation) ---
// // // async function callGeminiTranslate(text, targetLang) {
// // //     // This LLM call replaces the Google Cloud Translation SDK
// // //     const prompt = `Translate the following source text accurately into the language corresponding to the ISO 639-1 code "${targetLang}". Only return the translated text: ${text}`;
    
// // //     try {
// // //         const response = await ai.models.generateContent({
// // //             model: GEMINI_MODEL,
// // //             contents: [{ role: "user", parts: [{ text: prompt }] }],
// // //         });
        
// // //         return response.text.trim();
// // //     } catch (error) {
// // //         throw new Error(`Gemini translation failed: ${error.message}`);
// // //     }
// // // }

// // // // --- EXTERNAL TRANSCRIPTION HELPER (Runs Python Script) ---
// // // function runWhisperSTT(filePath) {
// // //     return new Promise((resolve, reject) => {
// // //         // Command format: python whisper_stt.py "path/to/file.mp3"
// // //         const pythonCommand = `python ${path.join(__dirname, 'whisper_stt.py')} "${filePath}"`;
        
// // //         exec(pythonCommand, (error, stdout, stderr) => {
// // //             if (error) {
// // //                 console.error(`Exec Error (STT): ${error.message}`);
// // //                 let pythonError = stderr;
// // //                 try {
// // //                     const errorObj = JSON.parse(stderr.trim());
// // //                     pythonError = errorObj.error || stderr.trim();
// // //                 } catch (e) {
// // //                     pythonError = stderr.trim();
// // //                 }
// // //                 return reject(new Error(`STT failed: ${pythonError}`));
// // //             }
            
// // //             // Success: stdout contains the transcribed text
// // //             resolve(stdout.trim());
// // //         });
// // //     });
// // // }
// // // // --- END EXTERNAL TRANSCRIPTION HELPER ---


// // // // --- 1. Text Translation (For Live Speech and Text Page) ---
// // // app.post('/api/translate/document', async (req, res) => {
// // //   const { sourceText, targetLanguage } = req.body;
  
// // //   if (!sourceText || !targetLanguage) {
// // //     return res.status(400).json({ error: 'Missing source text or target language.' });
// // //   }

// // //   try {
// // //     const translatedText = await callGeminiTranslate(sourceText, targetLanguage);
    
// // //     res.json({
// // //       transcribedText: sourceText,
// // //       translatedContent: translatedText,
// // //       sourceLanguage: 'auto', 
// // //       targetLanguage: targetLanguage,
// // //     });

// // //   } catch (error) {
// // //     console.error('Live Text translation error:', error.message);
// // //     res.status(500).json({ error: `Translation Failed: ${error.message}` });
// // //   }
// // // });


// // // // --- 2. Full Audio Localization (For Uploaded Files - USING LOCAL WHISPER) ---
// // // app.post('/api/localize/audio', upload.single('audio'), async (req, res) => {
// // //     if (!req.file) return res.status(400).json({ error: 'No audio file uploaded.' });
// // //     const { targetLanguage, sourceLanguage } = req.body;
// // //     const filePath = req.file.path;
// // //     let audioSourceText = '';
    
// // //     try {
// // //         // --- A. Speech-to-Text (LOCAL WHISPER VIA PYTHON) ---
// // //         console.log("Starting local Python Whisper transcription...");
// // //         audioSourceText = await runWhisperSTT(filePath); // <<< Using Python Child Process
        
// // //         if (!audioSourceText) {
// // //              throw new Error("STT failed: Transcription returned empty text.");
// // //         }
        
// // //         // --- B. Translation (GEMINI LLM) ---
// // //         const translatedText = await callGeminiTranslate(audioSourceText, targetLanguage);
        
// // //         // --- C. Text-to-Speech (SIMULATION) ---
// // //         // Since all external TTS is removed, we simulate audio creation.
// // //         const audioUrl = `http://localhost:${port}/public/simulated_audio.mp3`; 
        
// // //         res.json({
// // //             transcribedText: audioSourceText, 
// // //             translatedText: translatedText,
// // //             audioUrl: audioUrl,
// // //         });

// // //     } catch (error) {
// // //         console.error('Full Audio Localization Error:', error);
        
// // //         let errorMessage = `Audio localization failed: ${error.message}`;
// // //         if (errorMessage.includes("STT failed: Failed to load Whisper model")) {
// // //              errorMessage = `STT Failed: Python Environment or FFmpeg Missing. See server console for details.`;
// // //         } else if (error.code === 'ENOENT' || error.code === 'EPERM') {
// // //              errorMessage = `File Permission Error. Run server as Administrator or check file paths.`;
// // //         } 


// // //         res.status(500).json({ error: errorMessage });
// // //     } finally {
// // //         // Clean up the uploaded audio file
// // //         await unlinkAsync(filePath).catch(err => console.error("Cleanup cleanup:", err));
// // //     }
// // // });


// // // // --- 3. Full Video Localization (YOUTUBE URL PROCESSING) ---
// // // app.post('/api/localize/video', async (req, res) => {
// // //     const { videoUrl, targetLanguage, sourceLanguage } = req.body;
    
// // //     if (!videoUrl) return res.status(400).json({ error: 'Missing video URL.' });

// // //     // Use a placeholder name for the downloaded file
// // //     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `youtube_audio_${Date.now()}.mp3`);
// // //     let uploadedFile = null; 
// // //     let transcribedText = '';
    
// // //     try {
// // //         // 1. Download Audio from YouTube URL
// // //         console.log(`Downloading audio from YouTube URL: ${videoUrl}`);
        
// // //         const downloadResult = await youtubedl(videoUrl, {
// // //             output: DOWNLOAD_PATH,
// // //             extractAudio: true,
// // //             audioFormat: 'mp3',
// // //             format: 'bestaudio',
// // //             noWarnings: true,
// // //             limitRate: '1M',
// // //         });
        
// // //         if (!fs.existsSync(DOWNLOAD_PATH)) {
// // //             throw new Error(`Failed to download audio. Check video URL validity or yt-dlp installation.`);
// // //         }
        
// // //         // 2. STT (LOCAL WHISPER VIA PYTHON)
// // //         console.log("Starting Whisper transcription for downloaded audio...");
// // //         transcribedText = await runWhisperSTT(DOWNLOAD_PATH); // <<< Use local Whisper for STT
        
// // //         if (!transcribedText) {
// // //             throw new Error("Video transcription failed: Whisper returned empty text.");
// // //         }
        
// // //         // 3. Translation (GEMINI LLM)
// // //         const translatedText = await callGeminiTranslate(transcribedText, targetLanguage);
        
        
// // //         // 4. Subtitle Formatting (Final output text)
// // //         const formattedSubtitles = `Original Transcription (${sourceLanguage}):\n${transcribedText}\n\nTranslated Subtitles (${targetLanguage}):\n${translatedText}`;
        
        
// // //         res.json({
// // //             transcribedText: transcribedText, 
// // //             translatedSubtitles: formattedSubtitles,
// // //             audioUrl: null, // No synthesized audio track generated here
// // //             downloadLink: null,
// // //         });

// // //     } catch (error) {
// // //         console.error('Full Video Localization Error:', error);
// // //         res.status(500).json({ error: `Video processing failed: ${error.message}. Check local FFmpeg/Python setup.` });
// // //     } finally {
// // //         // 6. Clean up the downloaded audio file
// // //         if (fs.existsSync(DOWNLOAD_PATH)) {
// // //             await unlinkAsync(DOWNLOAD_PATH).catch(console.error);
// // //         }
// // //     }
// // // });


// // // // --- Server Setup ---

// // // // Serve static files (like the generated audio)
// // // app.use('/public', express.static(path.join(__dirname, 'public')));


// // // app.listen(port, () => {
// // //   console.log(`Server running on http://localhost:${port}`);
// // // });






































// // // const express = require('express');
// // // const cors = require('cors');
// // // const fs = require('fs');
// // // const path = require('path');
// // // const { promisify } = require('util');
// // // const multer = require('multer'); 
// // // const axios = require('axios');
// // // const youtubedl = require('youtube-dl-exec');
// // // const { exec } = require('child_process');
// // // const { GoogleGenerativeAI } = require('@google/generative-ai'); 
// // // // FIX: Import Node Summarizer
// // // const SummarizerManager = require("node-summarizer").SummarizerManager;
// // // require('dotenv').config();

// // // const app = express();
// // // const port = process.env.PORT || 5000;

// // // const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// // // const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// // // const GEMINI_MODEL = 'gemini-1.5-flash'; 

// // // const upload = multer({ dest: 'uploads/' });
// // // const unlinkAsync = promisify(fs.unlink);

// // // app.use(cors()); 
// // // app.use(express.json()); 

// // // if (!fs.existsSync('./uploads')) {
// // //     fs.mkdirSync('./uploads');
// // // }

// // // // --- GEMINI HELPER (For Translation and Video) ---
// // // async function callGeminiAI(prompt) {
// // //     try {
// // //         const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
// // //         const result = await model.generateContent(prompt);
// // //         const response = await result.response;
// // //         return response.text(); 
// // //     } catch (error) {
// // //         console.error("Gemini attempt failed:", error.message);
// // //         if (error.message.includes('404')) {
// // //             const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
// // //             const fbResult = await fallbackModel.generateContent(prompt);
// // //             const fbResponse = await fbResult.response;
// // //             return fbResponse.text();
// // //         }
// // //         throw error;
// // //     }
// // // }

// // // function runWhisperSTT(filePath) {
// // //     return new Promise((resolve, reject) => {
// // //         const pythonCommand = `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;
// // //         exec(pythonCommand, (error, stdout, stderr) => {
// // //             if (error) return reject(new Error(`STT failed: ${stderr || error.message}`));
// // //             resolve(stdout.trim());
// // //         });
// // //     });
// // // }

// // // // --- 1. LOCAL SUMMARIZATION ROUTE (No API Needed) ---
// // // app.post('/api/summarize', async (req, res) => {
// // //     const { text, detailLevel } = req.body;
// // //     if (!text) return res.status(400).json({ error: 'Missing text.' });

// // //     try {
// // //         console.log("Summarizing text locally...");
        
// // //         // Define how many sentences the summary should be
// // //         let sentenceCount = 3; 
// // //         if (detailLevel === 'short') sentenceCount = 2;
// // //         if (detailLevel === 'detailed') sentenceCount = 6;

// // //         // Initialize the local summarizer
// // //         const Summarizer = new SummarizerManager(text, sentenceCount);
        
// // //         // Use Frequency Analysis Algorithm (Extractive)
// // //         const summaryObj = Summarizer.getSummaryByFrequency();
// // //         let summaryText = summaryObj.summary;

// // //         // If user wants bullets, split by sentences and add dots
// // //         if (detailLevel === 'bullets') {
// // //             summaryText = summaryText
// // //                 .split('.')
// // //                 .filter(s => s.trim().length > 5)
// // //                 .map(s => `• ${s.trim()}.`)
// // //                 .join('\n');
// // //         }

// // //         res.json({ summary: summaryText });
// // //     } catch (error) {
// // //         console.error('Local Summarization Error:', error.message);
// // //         res.status(500).json({ error: "Local summarization failed. Check your text length." });
// // //     }
// // // });

// // // // --- 2. Text Translation Route (Still uses Gemini) ---
// // // app.post('/api/translate/document', async (req, res) => {
// // //     const { sourceText, targetLanguage } = req.body;
// // //     if (!sourceText || !targetLanguage) return res.status(400).json({ error: 'Missing data.' });
// // //     const prompt = `Translate the following source text accurately into the language for ISO code "${targetLanguage}". Return ONLY the translated text: ${sourceText}`;
// // //     try {
// // //         const translatedText = await callGeminiAI(prompt);
// // //         res.json({ transcribedText: sourceText, translatedContent: translatedText });
// // //     } catch (error) {
// // //         res.status(500).json({ error: error.message });
// // //     }
// // // });

// // // // --- 3. Video Localization Route (Still uses Gemini) ---
// // // app.post('/api/localize/video', async (req, res) => {
// // //     const { videoUrl, targetLanguage } = req.body;
// // //     if (!videoUrl) return res.status(400).json({ error: 'Missing video URL.' });
// // //     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `video_${Date.now()}.mp3`);
// // //     try {
// // //         console.log(`Downloading: ${videoUrl}`);
// // //         await youtubedl(videoUrl, {
// // //             output: DOWNLOAD_PATH,
// // //             extractAudio: true,
// // //             audioFormat: 'mp3',
// // //             noWarnings: true,
// // //         });
// // //         if (!fs.existsSync(DOWNLOAD_PATH)) throw new Error("Audio extraction failed.");
// // //         console.log("Transcribing...");
// // //         const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);
// // //         console.log("Translating...");
// // //         const translationPrompt = `Translate this to ISO code "${targetLanguage}": ${transcribedText}`;
// // //         const translatedText = await callGeminiAI(translationPrompt);
// // //         res.json({
// // //             transcribedText: transcribedText, 
// // //             translatedSubtitles: translatedText,
// // //         });
// // //     } catch (error) {
// // //         res.status(500).json({ error: error.message });
// // //     } finally {
// // //         if (fs.existsSync(DOWNLOAD_PATH)) {
// // //             await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
// // //         }
// // //     }
// // // });

// // // app.use('/public', express.static(path.join(__dirname, 'public')));

// // // app.listen(port, () => {
// // //     console.log(`Server running on http://localhost:${port}`);
// // // });














// // // const express = require('express');
// // // const cors = require('cors');
// // // const fs = require('fs');
// // // const path = require('path');
// // // const { promisify } = require('util');
// // // const multer = require('multer'); 
// // // const axios = require('axios');
// // // const youtubedl = require('youtube-dl-exec');
// // // const { exec } = require('child_process');
// // // const { GoogleGenerativeAI } = require('@google/generative-ai'); 
// // // const SummarizerManager = require("node-summarizer").SummarizerManager;
// // // require('dotenv').config();

// // // const app = express();
// // // const port = process.env.PORT || 5000;

// // // const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// // // const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// // // const GEMINI_MODEL = 'gemini-1.5-flash'; 

// // // const upload = multer({ dest: 'uploads/' });
// // // const unlinkAsync = promisify(fs.unlink);

// // // app.use(cors()); 
// // // app.use(express.json()); 

// // // if (!fs.existsSync('./uploads')) {
// // //     fs.mkdirSync('./uploads');
// // // }

// // // // --- GEMINI HELPER ---
// // // async function callGeminiAI(prompt) {
// // //     try {
// // //         const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
// // //         const result = await model.generateContent(prompt);
// // //         const response = await result.response;
// // //         return response.text(); 
// // //     } catch (error) {
// // //         console.error("Gemini attempt failed:", error.message);
// // //         if (error.message.includes('404')) {
// // //             const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
// // //             const fbResult = await fallbackModel.generateContent(prompt);
// // //             const fbResponse = await fbResult.response;
// // //             return fbResponse.text();
// // //         }
// // //         throw error;
// // //     }
// // // }

// // // function runWhisperSTT(filePath) {
// // //     return new Promise((resolve, reject) => {
// // //         const pythonCommand = `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;
// // //         exec(pythonCommand, (error, stdout, stderr) => {
// // //             if (error) return reject(new Error(`STT failed: ${stderr || error.message}`));
// // //             resolve(stdout.trim());
// // //         });
// // //     });
// // // }

// // // // --- 1. UPDATED SUMMARIZATION ROUTE ---
// // // app.post('/api/summarize', async (req, res) => {
// // //     const { text, detailLevel } = req.body;
// // //     if (!text) return res.status(400).json({ error: 'Missing text.' });

// // //     try {
// // //         console.log("Summarizing text locally...");
        
// // //         let sentenceCount = 3; 
// // //         if (detailLevel === 'short') sentenceCount = 2;
// // //         if (detailLevel === 'detailed') sentenceCount = 6;

// // //         const Summarizer = new SummarizerManager(text, sentenceCount);
// // //         const summaryObj = Summarizer.getSummaryByFrequency();
// // //         let summaryText = summaryObj.summary;

// // //         // FIX: Ensure bullet points are joined by newlines and formatted correctly
// // //         if (detailLevel === 'bullets') {
// // //             summaryText = summaryText
// // //                 .split('.')                       // Split into sentences
// // //                 .map(s => s.trim())               // Clean whitespace
// // //                 .filter(s => s.length > 5)        // Remove empty/tiny fragments
// // //                 .map(s => `• ${s}.`)              // Add bullet and period
// // //                 .join('\n');                      // Join with a HARD newline
// // //         }

// // //         res.json({ summary: summaryText });
// // //     } catch (error) {
// // //         console.error('Local Summarization Error:', error.message);
// // //         res.status(500).json({ error: "Local summarization failed." });
// // //     }
// // // });

// // // // --- 2. Translation Route ---
// // // app.post('/api/translate/document', async (req, res) => {
// // //     const { sourceText, targetLanguage } = req.body;
// // //     if (!sourceText || !targetLanguage) return res.status(400).json({ error: 'Missing data.' });
// // //     const prompt = `Translate the following source text accurately into the language for ISO code "${targetLanguage}". Return ONLY the translated text: ${sourceText}`;
// // //     try {
// // //         const translatedText = await callGeminiAI(prompt);
// // //         res.json({ transcribedText: sourceText, translatedContent: translatedText });
// // //     } catch (error) {
// // //         res.status(500).json({ error: error.message });
// // //     }
// // // });

// // // // --- 3. Video Localization Route ---
// // // app.post('/api/localize/video', async (req, res) => {
// // //     const { videoUrl, targetLanguage } = req.body;
// // //     if (!videoUrl) return res.status(400).json({ error: 'Missing video URL.' });
// // //     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `video_${Date.now()}.mp3`);
// // //     try {
// // //         console.log(`Downloading: ${videoUrl}`);
// // //         await youtubedl(videoUrl, {
// // //             output: DOWNLOAD_PATH,
// // //             extractAudio: true,
// // //             audioFormat: 'mp3',
// // //             noWarnings: true,
// // //         });
// // //         if (!fs.existsSync(DOWNLOAD_PATH)) throw new Error("Audio extraction failed.");
// // //         console.log("Transcribing...");
// // //         const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);
// // //         console.log("Translating...");
// // //         const translationPrompt = `Translate this to ISO code "${targetLanguage}": ${transcribedText}`;
// // //         const translatedText = await callGeminiAI(translationPrompt);
// // //         res.json({
// // //             transcribedText: transcribedText, 
// // //             translatedSubtitles: translatedText,
// // //         });
// // //     } catch (error) {
// // //         res.status(500).json({ error: error.message });
// // //     } finally {
// // //         if (fs.existsSync(DOWNLOAD_PATH)) {
// // //             await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
// // //         }
// // //     }
// // // });

// // // app.use('/public', express.static(path.join(__dirname, 'public')));

// // // app.listen(port, () => {
// // //     console.log(`Server running on http://localhost:${port}`);
// // // });














// // // const express = require('express');
// // // const cors = require('cors');
// // // const fs = require('fs');
// // // const path = require('path');
// // // const { promisify } = require('util');
// // // const multer = require('multer'); 
// // // const youtubedl = require('youtube-dl-exec');
// // // const { exec } = require('child_process');
// // // const { GoogleGenerativeAI } = require('@google/generative-ai'); 
// // // const SummarizerManager = require("node-summarizer").SummarizerManager;
// // // require('dotenv').config();

// // // const app = express();
// // // const port = process.env.PORT || 5000;

// // // const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// // // const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// // // // Use the stable model name
// // // const GEMINI_MODEL = 'gemini-1.5-flash'; 

// // // const upload = multer({ dest: 'uploads/' });
// // // const unlinkAsync = promisify(fs.unlink);

// // // app.use(cors()); 
// // // app.use(express.json()); 

// // // if (!fs.existsSync('./uploads')) {
// // //     fs.mkdirSync('./uploads');
// // // }

// // // // --- FIXED GEMINI HELPER ---
// // // async function callGeminiAI(prompt) {
// // //     try {
// // //         const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
// // //         const result = await model.generateContent(prompt);
// // //         const response = await result.response;
// // //         return response.text(); 
// // //     } catch (error) {
// // //         console.error("Gemini attempt failed:", error.message);
// // //         // Robust fallback for common 404/Connection issues
// // //         if (error.message.includes('404') || error.message.includes('fetch failed')) {
// // //             const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
// // //             const fbResult = await fallbackModel.generateContent(prompt);
// // //             const fbResponse = await fbResult.response;
// // //             return fbResponse.text();
// // //         }
// // //         throw error;
// // //     }
// // // }

// // // function runWhisperSTT(filePath) {
// // //     return new Promise((resolve, reject) => {
// // //         const pythonCommand = `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;
// // //         exec(pythonCommand, (error, stdout, stderr) => {
// // //             if (error) return reject(new Error(`STT failed: ${stderr || error.message}`));
// // //             resolve(stdout.trim());
// // //         });
// // //     });
// // // }

// // // // --- 1. SUMMARIZATION ROUTE (Working Locally) ---
// // // app.post('/api/summarize', async (req, res) => {
// // //     const { text, detailLevel } = req.body;
// // //     if (!text) return res.status(400).json({ error: 'Missing text.' });

// // //     try {
// // //         let sentenceCount = 3; 
// // //         if (detailLevel === 'short') sentenceCount = 2;
// // //         if (detailLevel === 'detailed') sentenceCount = 6;

// // //         const Summarizer = new SummarizerManager(text, sentenceCount);
// // //         const summaryObj = Summarizer.getSummaryByFrequency();
// // //         let summaryText = summaryObj.summary;

// // //         if (detailLevel === 'bullets') {
// // //             summaryText = summaryText
// // //                 .split('.')
// // //                 .map(s => s.trim())
// // //                 .filter(s => s.length > 5)
// // //                 .map(s => `• ${s}.`)
// // //                 .join('\n');
// // //         }

// // //         res.json({ summary: summaryText });
// // //     } catch (error) {
// // //         res.status(500).json({ error: "Local summarization failed." });
// // //     }
// // // });

// // // // --- 2. TRANSLATION ROUTE (Fixed Backticks) ---
// // // app.post('/api/translate/document', async (req, res) => {
// // //     const { sourceText, targetLanguage } = req.body;
// // //     if (!sourceText || !targetLanguage) return res.status(400).json({ error: 'Missing data.' });
    
// // //     // FIX: Wrapped in backticks to allow variable interpolation
// // //     const prompt = `Translate the following source text accurately into the language for ISO code "${targetLanguage}". Return ONLY the translated text: ${sourceText}`;
    
// // //     try {
// // //         const translatedText = await callGeminiAI(prompt);
// // //         res.json({ transcribedText: sourceText, translatedContent: translatedText });
// // //     } catch (error) {
// // //         res.status(500).json({ error: error.message });
// // //     }
// // // });

// // // // --- 3. VIDEO LOCALIZATION ROUTE ---
// // // app.post('/api/localize/video', async (req, res) => {
// // //     const { videoUrl, targetLanguage } = req.body;
// // //     if (!videoUrl) return res.status(400).json({ error: 'Missing video URL.' });
// // //     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `video_${Date.now()}.mp3`);
// // //     try {
// // //         await youtubedl(videoUrl, {
// // //             output: DOWNLOAD_PATH,
// // //             extractAudio: true,
// // //             audioFormat: 'mp3',
// // //         });
// // //         const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);
// // //         const translatedText = await callGeminiAI(`Translate to ISO "${targetLanguage}": ${transcribedText}`);
// // //         res.json({ transcribedText, translatedSubtitles: translatedText });
// // //     } catch (error) {
// // //         res.status(500).json({ error: error.message });
// // //     } finally {
// // //         if (fs.existsSync(DOWNLOAD_PATH)) {
// // //             await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
// // //         }
// // //     }
// // // });

// // // app.use('/public', express.static(path.join(__dirname, 'public')));

// // // app.listen(port, () => {
// // //     console.log(`Server running on http://localhost:${port}`);
// // // });





































// // const express = require('express');
// // const cors = require('cors');
// // const fs = require('fs');
// // const path = require('path');
// // const { promisify } = require('util');
// // const multer = require('multer'); 
// // const youtubedl = require('youtube-dl-exec');
// // const { exec } = require('child_process');
// // const { GoogleGenerativeAI } = require('@google/generative-ai'); 
// // const SummarizerManager = require("node-summarizer").SummarizerManager;
// // require('dotenv').config();

// // const app = express();
// // const port = process.env.PORT || 5000;

// // // --- API Configuration ---
// // const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// // const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// // // Updated to the best performing model from your list-models.js output
// // const GEMINI_MODEL = 'gemini-3-flash'; 

// // const upload = multer({ dest: 'uploads/' });
// // const unlinkAsync = promisify(fs.unlink);

// // app.use(cors()); 
// // app.use(express.json()); 

// // if (!fs.existsSync('./uploads')) {
// //     fs.mkdirSync('./uploads');
// // }

// // // --- UPDATED GEMINI HELPER ---
// // async function callGeminiAI(prompt) {
// //     // List of models confirmed to work with your API key
// //     const modelsToTry = ["gemini-3-flash", "gemini-2.5-flash", "gemini-2.0-flash"];

// //     for (const modelName of modelsToTry) {
// //         try {
// //             console.log(`System: Engaging ${modelName} pipeline...`);
// //             const model = genAI.getGenerativeModel({ model: modelName });
// //             const result = await model.generateContent(prompt);
// //             const response = await result.response;
// //             return response.text(); 
// //         } catch (error) {
// //             console.warn(`Engine Alert: ${modelName} failed - ${error.message}`);
// //             // If it's a 404, we continue to the next model. Otherwise, we throw.
// //             if (!error.message.includes('404') && modelName === modelsToTry[modelsToTry.length - 1]) {
// //                 throw error;
// //             }
// //         }
// //     }
// //     throw new Error("All AI model variants failed to respond.");
// // }

// // function runWhisperSTT(filePath) {
// //     return new Promise((resolve, reject) => {
// //         const pythonCommand = `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;
// //         exec(pythonCommand, (error, stdout, stderr) => {
// //             if (error) return reject(new Error(`STT failed: ${stderr || error.message}`));
// //             resolve(stdout.trim());
// //         });
// //     });
// // }

// // // --- 1. SUMMARIZATION ROUTE (Local Extraction) ---
// // app.post('/api/summarize', async (req, res) => {
// //     const { text, detailLevel } = req.body;
// //     if (!text) return res.status(400).json({ error: 'Missing text.' });

// //     try {
// //         console.log("Summarizing text locally...");
// //         let sentenceCount = 3; 
// //         if (detailLevel === 'short') sentenceCount = 2;
// //         if (detailLevel === 'detailed') sentenceCount = 6;

// //         const Summarizer = new SummarizerManager(text, sentenceCount);
// //         const summaryObj = Summarizer.getSummaryByFrequency();
// //         let summaryText = summaryObj.summary;

// //         if (detailLevel === 'bullets') {
// //             summaryText = summaryText
// //                 .split('.')
// //                 .map(s => s.trim())
// //                 .filter(s => s.length > 5)
// //                 .map(s => `• ${s}.`)
// //                 .join('\n');
// //         }

// //         res.json({ summary: summaryText });
// //     } catch (error) {
// //         console.error('Local Summarization Error:', error.message);
// //         res.status(500).json({ error: "Local summarization failed." });
// //     }
// // });

// // // --- 2. TRANSLATION ROUTE (Gemini 3 Powered) ---
// // app.post('/api/translate/document', async (req, res) => {
// //     const { sourceText, targetLanguage } = req.body;
// //     if (!sourceText || !targetLanguage) return res.status(400).json({ error: 'Missing data.' });
    
// //     const prompt = `Translate the following source text accurately into the language for ISO code "${targetLanguage}". Return ONLY the translated text: ${sourceText}`;
    
// //     try {
// //         const translatedText = await callGeminiAI(prompt);
// //         res.json({ transcribedText: sourceText, translatedContent: translatedText });
// //     } catch (error) {
// //         console.error('Translation Error:', error.message);
// //         res.status(500).json({ error: error.message });
// //     }
// // });

// // // --- 3. VIDEO LOCALIZATION ROUTE ---
// // app.post('/api/localize/video', async (req, res) => {
// //     const { videoUrl, targetLanguage } = req.body;
// //     if (!videoUrl) return res.status(400).json({ error: 'Missing video URL.' });
// //     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `video_${Date.now()}.mp3`);
// //     try {
// //         console.log(`Downloading: ${videoUrl}`);
// //         await youtubedl(videoUrl, {
// //             output: DOWNLOAD_PATH,
// //             extractAudio: true,
// //             audioFormat: 'mp3',
// //         });
        
// //         console.log("Transcribing with Local Whisper...");
// //         const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);
        
// //         console.log("Translating with Gemini 3...");
// //         const translatedText = await callGeminiAI(`Translate to ISO "${targetLanguage}": ${transcribedText}`);
        
// //         res.json({ transcribedText, translatedSubtitles: translatedText });
// //     } catch (error) {
// //         console.error('Video Localization Error:', error.message);
// //         res.status(500).json({ error: error.message });
// //     } finally {
// //         if (fs.existsSync(DOWNLOAD_PATH)) {
// //             await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
// //         }
// //     }
// // });

// // app.use('/public', express.static(path.join(__dirname, 'public')));

// // app.listen(port, () => {
// //     console.log(`LearnBridge AI Engine Version 2.4.0 active on http://localhost:${port}`);
// // });






























// const express = require('express');
// const cors = require('cors');
// const fs = require('fs');
// const path = require('path');
// const { promisify } = require('util');
// const multer = require('multer'); 
// const youtubedl = require('youtube-dl-exec');
// const { exec } = require('child_process');
// const { GoogleGenerativeAI } = require('@google/generative-ai'); 
// const SummarizerManager = require("node-summarizer").SummarizerManager;
// require('dotenv').config();

// const app = express();
// const port = process.env.PORT || 5000;

// // --- API Configuration ---
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// const GEMINI_MODEL = 'gemini-3-flash'; 

// const upload = multer({ dest: 'uploads/' });
// const unlinkAsync = promisify(fs.unlink);

// app.use(cors()); 
// app.use(express.json()); 

// if (!fs.existsSync('./uploads')) {
//     fs.mkdirSync('./uploads');
// }

// // --- CORE GEMINI HELPER ---
// async function callGeminiAI(prompt) {
//     const modelsToTry = ["gemini-3-flash", "gemini-2.5-flash", "gemini-2.0-flash"];
//     for (const modelName of modelsToTry) {
//         try {
//             const model = genAI.getGenerativeModel({ model: modelName });
//             const result = await model.generateContent(prompt);
//             const response = await result.response;
//             return response.text(); 
//         } catch (error) {
//             if (!error.message.includes('404') && modelName === modelsToTry[modelsToTry.length - 1]) {
//                 throw error;
//             }
//         }
//     }
//     throw new Error("All AI model variants failed to respond.");
// }

// // --- 1. CHATBOT ROUTE (Neural Assistant) ---
// app.post('/api/chat/language-assistant', async (req, res) => {
//     const { message } = req.body;
//     if (!message) return res.status(400).json({ error: "Missing message." });

//     const assistantPrompt = `
//         You are the LearnBridge AI Language Assistant. 
//         Focus on grammar, synonyms, and definitions.
//         User Query: ${message}
//     `;

//     try {
//         const reply = await callGeminiAI(assistantPrompt);
//         res.json({ reply });
//     } catch (error) {
//         res.status(500).json({ error: "Assistant pipeline failed." });
//     }
// });

// // --- 2. SUMMARIZATION ROUTE ---
// app.post('/api/summarize', async (req, res) => {
//     const { text, detailLevel } = req.body;
//     try {
//         let sentenceCount = detailLevel === 'detailed' ? 6 : (detailLevel === 'short' ? 2 : 3);
//         const Summarizer = new SummarizerManager(text, sentenceCount);
//         const summaryObj = Summarizer.getSummaryByFrequency();
//         let summaryText = summaryObj.summary;

//         if (detailLevel === 'bullets') {
//             summaryText = summaryText.split('.').map(s => s.trim()).filter(s => s.length > 5).map(s => `• ${s}.`).join('\n');
//         }
//         res.json({ summary: summaryText });
//     } catch (error) {
//         res.status(500).json({ error: "Summarizer failed." });
//     }
// });

// // --- 3. TRANSLATION ROUTE (STRICT OUTPUT FIX) ---
// app.post('/api/translate/document', async (req, res) => {
//     const { sourceText, targetLanguage } = req.body;
    
//     if (!sourceText) return res.status(400).json({ error: "No text." });

//     // This prompt forces Gemini to act as a RAW mapping tool.
//     const strictPrompt = `
//         Act as a direct word-for-word translation mapping tool.
//         Target Language: ${targetLanguage}
        
//         STRICT RULES:
//         1. Output ONLY the translated characters in ${targetLanguage}.
//         2. DO NOT include English text.
//         3. DO NOT include transliterations (no Latin/English alphabet).
//         4. DO NOT use bolding (**), italics, or markdown.
//         5. DO NOT provide multiple choices or explanations.
//         6. If input is "Hello" and target is "gu", output ONLY: નમસ્તે
        
//         INPUT: ${sourceText}
//     `;

//     try {
//         const rawResponse = await callGeminiAI(strictPrompt);
        
//         // Final backend filter: Remove any accidental English letters or Markdown stars
//         const filteredOutput = rawResponse
//             .replace(/[a-zA-Z]/g, "")  // Removes any English/Latin characters
//             .replace(/[*#:_]/g, "")    // Removes Markdown/formatting marks
//             .trim();
        
//         res.json({ 
//             transcribedText: sourceText, 
//             translatedContent: filteredOutput 
//         });
//     } catch (error) {
//         res.status(500).json({ error: "Translation error." });
//     }
// });

// // --- 4. VIDEO LOCALIZATION ROUTE ---
// app.post('/api/localize/video', async (req, res) => {
//     const { videoUrl, targetLanguage } = req.body;
//     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `v_${Date.now()}.mp3`);
//     try {
//         await youtubedl(videoUrl, { output: DOWNLOAD_PATH, extractAudio: true, audioFormat: 'mp3' });
//         const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);
//         const translatedText = await callGeminiAI(`Direct translation only to ${targetLanguage}: ${transcribedText}`);
//         res.json({ transcribedText, translatedSubtitles: translatedText.replace(/[a-zA-Z*]/g, "").trim() });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     } finally {
//         if (fs.existsSync(DOWNLOAD_PATH)) await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
//     }
// });

// app.listen(port, () => console.log(`Engine active on ${port}`));

































// const express = require('express');
// const cors = require('cors');
// const fs = require('fs');
// const path = require('path');
// const { promisify } = require('util');
// const multer = require('multer'); 
// const youtubedl = require('youtube-dl-exec');
// const { exec } = require('child_process');
// const { GoogleGenerativeAI } = require('@google/generative-ai'); 
// const SummarizerManager = require("node-summarizer").SummarizerManager;
// require('dotenv').config();

// const app = express();
// const port = process.env.PORT || 5000;

// // --- API Configuration ---
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
// const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// const GEMINI_MODEL = 'gemini-3-flash'; //

// const upload = multer({ dest: 'uploads/' });
// const unlinkAsync = promisify(fs.unlink);

// // --- MIDDLEWARE (Order is Important) ---
// app.use(cors()); 
// app.use(express.json()); 

// // Debugger to see incoming requests in the terminal
// app.use((req, res, next) => {
//     console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
//     next();
// });

// if (!fs.existsSync('./uploads')) {
//     fs.mkdirSync('./uploads');
// }

// // --- CORE GEMINI HELPER ---
// async function callGeminiAI(prompt) {
//     const modelsToTry = ["gemini-3-flash", "gemini-2.5-flash", "gemini-2.0-flash"];
//     for (const modelName of modelsToTry) {
//         try {
//             console.log(`System: Engaging ${modelName} pipeline...`);
//             const model = genAI.getGenerativeModel({ model: modelName });
//             const result = await model.generateContent(prompt);
//             const response = await result.response;
//             return response.text(); 
//         } catch (error) {
//             console.warn(`Engine Alert: ${modelName} failed - ${error.message}`);
//             if (!error.message.includes('404') && modelName === modelsToTry[modelsToTry.length - 1]) {
//                 throw error;
//             }
//         }
//     }
//     throw new Error("All AI model variants failed to respond.");
// }

// // --- WHISPER STT HELPER ---
// function runWhisperSTT(filePath) {
//     return new Promise((resolve, reject) => {
//         const pythonCommand = `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;
//         exec(pythonCommand, (error, stdout, stderr) => {
//             if (error) return reject(new Error(`STT failed: ${stderr || error.message}`));
//             resolve(stdout.trim());
//         });
//     });
// }

// // --- 1. CHATBOT ROUTE ---
// app.post('/api/chat/language-assistant', async (req, res) => {
//     const { message } = req.body;
//     if (!message) return res.status(400).json({ error: "Missing message." });

//     const assistantPrompt = `
//         You are the LearnBridge AI Language Assistant. 
//         Focus exclusively on linguistics: synonyms, antonyms, and grammar.
//         User Query: ${message}
//     `;

//     try {
//         const reply = await callGeminiAI(assistantPrompt);
//         res.json({ reply });
//     } catch (error) {
//         res.status(500).json({ error: "Neural assistant pipeline failed." });
//     }
// });

// // --- 2. SUMMARIZATION ROUTE ---
// app.post('/api/summarize', async (req, res) => {
//     const { text, detailLevel } = req.body;
//     try {
//         let sentenceCount = detailLevel === 'detailed' ? 6 : (detailLevel === 'short' ? 2 : 3);
//         const Summarizer = new SummarizerManager(text, sentenceCount);
//         const summaryObj = Summarizer.getSummaryByFrequency();
//         let summaryText = summaryObj.summary;

//         if (detailLevel === 'bullets') {
//             summaryText = summaryText.split('.').map(s => s.trim()).filter(s => s.length > 5).map(s => `• ${s}.`).join('\n');
//         }
//         res.json({ summary: summaryText });
//     } catch (error) {
//         res.status(500).json({ error: "Local summarization failed." });
//     }
// });

// // --- 3. TRANSLATION ROUTE (Direct Mapping with Regex Filter) ---
// app.post('/api/translate/document', async (req, res) => {
//     const { sourceText, targetLanguage } = req.body;
//     if (!sourceText) return res.status(400).json({ error: "No text provided." });

//     const strictPrompt = `
//         Translate exactly into ISO code: ${targetLanguage}.
//         Output ONLY the translated characters. No labels, no English, no transliteration.
//         TEXT: ${sourceText}
//     `;

//     try {
//         const rawText = await callGeminiAI(strictPrompt);
//         // Clean all English characters and formatting
//         const cleanOutput = rawText.replace(/[a-zA-Z]/g, "").replace(/[*:#_`]/g, "").trim();
//         res.json({ translatedContent: cleanOutput });
//     } catch (error) {
//         res.status(500).json({ error: "Translation mapping failed." });
//     }
// });

// // --- 4. VIDEO LOCALIZATION ROUTE (Updated for Native Script Output) ---
// app.post('/api/localize/video', async (req, res) => {
//     const { videoUrl, targetLanguage } = req.body;
    
//     if (!videoUrl) {
//         return res.status(400).json({ error: 'Missing video URL.' });
//     }

//     const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `video_${Date.now()}.mp3`);
    
//     try {
//         console.log(`Starting localization for: ${videoUrl}`);
        
//         // Audio Extraction
//         await youtubedl(videoUrl, { 
//             output: DOWNLOAD_PATH, 
//             extractAudio: true, 
//             audioFormat: 'mp3' 
//         });

//         // Transcription
//         const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);

//         // --- UPDATED PROMPT: Forces Native Characters and forbids Transliteration ---
//         const translationPrompt = `
//             TASK: Translate the following text into the NATIVE script of the language: ${targetLanguage}.
            
//             STRICT RULES:
//             1. Use ONLY the native alphabet (e.g., if Hindi, use Devanagari characters).
//             2. NEVER use Latin/English letters (a, b, c, ā, ī, ō).
//             3. DO NOT provide transliteration or pronunciation guides.
//             4. Output ONLY the translated text.
            
//             TEXT TO TRANSLATE:
//             ${transcribedText}
//         `;

//         const translatedText = await callGeminiAI(translationPrompt);
        
//         // Clean up: This regex removes any accidental English letters but leaves Unicode (Hindi/Marathi) intact
//         const cleanSubtitles = translatedText
//             .replace(/[a-zA-Z]/g, "") 
//             .replace(/[*#:_`]/g, "")
//             .trim();

//         res.json({ 
//             transcribedText, 
//             translatedSubtitles: cleanSubtitles 
//         });

//     } catch (error) {
//         console.error("Video Route Error:", error.message);
//         res.status(500).json({ error: `Video localization failed: ${error.message}` });
//     } finally {
//         if (fs.existsSync(DOWNLOAD_PATH)) {
//             await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
//         }
//     }
// });
































//new updated 
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { promisify } = require('util');
const multer = require('multer'); 
const youtubedl = require('youtube-dl-exec');
const { exec } = require('child_process');
const { GoogleGenerativeAI } = require('@google/generative-ai'); 
const SummarizerManager = require("node-summarizer").SummarizerManager;
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// --- API Configuration ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const GEMINI_MODEL = 'gemini-3-flash'; //

const upload = multer({ dest: 'uploads/' });
const unlinkAsync = promisify(fs.unlink);

// --- MIDDLEWARE (Order is Important) ---
app.use(cors()); 
app.use(express.json()); 

// Debugger to see incoming requests in the terminal
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads');
}

// --- CORE GEMINI HELPER ---
async function callGeminiAI(prompt) {
    const modelsToTry = ["gemini-3-flash", "gemini-2.5-flash", "gemini-2.0-flash"];
    for (const modelName of modelsToTry) {
        try {
            console.log(`System: Engaging ${modelName} pipeline...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text(); 
        } catch (error) {
            console.warn(`Engine Alert: ${modelName} failed - ${error.message}`);
            if (!error.message.includes('404') && modelName === modelsToTry[modelsToTry.length - 1]) {
                throw error;
            }
        }
    }
    throw new Error("All AI model variants failed to respond.");
}

// --- WHISPER STT HELPER ---
function runWhisperSTT(filePath) {
    return new Promise((resolve, reject) => {
        const pythonCommand = `python "${path.join(__dirname, 'whisper_stt.py')}" "${filePath}"`;
        exec(pythonCommand, (error, stdout, stderr) => {
            if (error) return reject(new Error(`STT failed: ${stderr || error.message}`));
            resolve(stdout.trim());
        });
    });
}

// --- 1. CHATBOT ROUTE ---
app.post('/api/chat/language-assistant', async (req, res) => {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Missing message." });

    const assistantPrompt = `
        You are the LearnBridge AI Language Assistant. 
        Focus exclusively on linguistics: synonyms, antonyms, and grammar.
        User Query: ${message}
    `;

    try {
        const reply = await callGeminiAI(assistantPrompt);
        res.json({ reply });
    } catch (error) {
        res.status(500).json({ error: "Neural assistant pipeline failed." });
    }
});

// --- 2. SUMMARIZATION ROUTE ---
app.post('/api/summarize', async (req, res) => {
    const { text, detailLevel } = req.body;
    try {
        let sentenceCount = detailLevel === 'detailed' ? 6 : (detailLevel === 'short' ? 2 : 3);
        const Summarizer = new SummarizerManager(text, sentenceCount);
        const summaryObj = Summarizer.getSummaryByFrequency();
        let summaryText = summaryObj.summary;

        if (detailLevel === 'bullets') {
            summaryText = summaryText.split('.').map(s => s.trim()).filter(s => s.length > 5).map(s => `• ${s}.`).join('\n');
        }
        res.json({ summary: summaryText });
    } catch (error) {
        res.status(500).json({ error: "Local summarization failed." });
    }
});

// --- 3. TRANSLATION ROUTE (Direct Mapping with Regex Filter) ---
app.post('/api/translate/document', async (req, res) => {
    const { sourceText, targetLanguage } = req.body;
    if (!sourceText) return res.status(400).json({ error: "No text provided." });

    const strictPrompt = `
        Translate exactly into ISO code: ${targetLanguage}.
        Output ONLY the translated characters. No labels, no English, no transliteration.
        TEXT: ${sourceText}
    `;

    try {
        const rawText = await callGeminiAI(strictPrompt);
        const cleanOutput = rawText.replace(/[a-zA-Z]/g, "").replace(/[*:#_`]/g, "").trim();
        res.json({ translatedContent: cleanOutput });
    } catch (error) {
        res.status(500).json({ error: "Translation mapping failed." });
    }
});

// --- 4. VIDEO LOCALIZATION ROUTE (Updated for Native Script Output) ---
app.post('/api/localize/video', async (req, res) => {
    const { videoUrl, targetLanguage } = req.body;
    
    if (!videoUrl) {
        return res.status(400).json({ error: 'Missing video URL.' });
    }

    const DOWNLOAD_PATH = path.join(__dirname, 'uploads', `video_${Date.now()}.mp3`);
    
    try {
        console.log(`Starting localization for: ${videoUrl}`);
        
        // Audio Extraction
        await youtubedl(videoUrl, { 
            output: DOWNLOAD_PATH, 
            extractAudio: true, 
            audioFormat: 'mp3' 
        });

        // Transcription
        const transcribedText = await runWhisperSTT(DOWNLOAD_PATH);

        // --- UPDATED PROMPT: Forces Native Characters and forbids Transliteration ---
        const translationPrompt = `
            TASK: Translate the following text into the NATIVE script of the language: ${targetLanguage}.
            
            STRICT RULES:
            1. Use ONLY the native alphabet (e.g., if Hindi, use Devanagari characters).
            2. NEVER use Latin/English letters (a, b, c, ā, ī, ō).
            3. DO NOT provide transliteration or pronunciation guides.
            4. Output ONLY the translated text.
            
            TEXT TO TRANSLATE:
            ${transcribedText}
        `;

        const translatedText = await callGeminiAI(translationPrompt);
        
        const cleanSubtitles = translatedText
            .replace(/[a-zA-Z]/g, "") 
            .replace(/[*#:_`]/g, "")
            .trim();

        res.json({ 
            transcribedText, 
            translatedSubtitles: cleanSubtitles 
        });

    } catch (error) {
        console.error("Video Route Error:", error.message);
        res.status(500).json({ error: `Video localization failed: ${error.message}` });
    } finally {
        if (fs.existsSync(DOWNLOAD_PATH)) {
            await unlinkAsync(DOWNLOAD_PATH).catch(() => {});
        }
    }
});

// --- 5. AUDIO LOCALIZATION ROUTE (REQUIRED FOR AudioLocalization.js) ---
app.post('/api/localize/audio', upload.single('audio'), async (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No audio file uploaded." });
    const { targetLanguage } = req.body;

    try {
        console.log(`Starting Audio Localization: ${req.file.originalname}`);
        const transcribedText = await runWhisperSTT(req.file.path);
        
        const translationPrompt = `
            TASK: Translate the following text into the NATIVE script of the language: ${targetLanguage}.
            STRICT RULES: Use ONLY native script characters. Output ONLY translated text. No Latin.
            TEXT: ${transcribedText}
        `;
        
        const translatedText = await callGeminiAI(translationPrompt);
        const cleanOutput = translatedText.replace(/[a-zA-Z]/g, "").replace(/[*#:_`]/g, "").trim();

        res.json({ 
            transcribedText: transcribedText, 
            translatedText: cleanOutput 
        });
    } catch (error) {
        res.status(500).json({ error: `Audio localization failed: ${error.message}` });
    } finally {
        if (req.file) await unlinkAsync(req.file.path).catch(() => {});
    }
});

// --- SERVER INITIALIZATION (The Missing "Port Thing") ---
app.listen(port, () => {
    console.log(`🚀 LearnBridge AI Engine v2.4.0 active on http://localhost:${port}`);
});