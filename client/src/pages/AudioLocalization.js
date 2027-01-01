
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { translateDocument, localizeAudio } from '../services/api';

/**
 * AudioLocalization Component: Professional Neural Voice Workspace
 * Version 3.3.1 - API Centralization Update
 */
function App() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // --- Inline Neural Capture Logic ---
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  // --- Core States ---
  const [selectedAudioFile, setSelectedAudioFile] = useState(null);
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('hi');
  const [localizationResult, setLocalizationResult] = useState(null);
  const [isProcessingAudio, setIsProcessingAudio] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const browserSpeechSynthRef = useRef(
    typeof window !== 'undefined' ? window.speechSynthesis : null
  );

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            setTranscript(
              (prev) => prev + event.results[i][0].transcript + ' '
            );
          }
        }
      };

      recognitionRef.current.onend = () => setIsListening(false);
      recognitionRef.current.onerror = () => setIsListening(false);
    }
  }, []);

  const startListening = (lang = 'en-US') => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = lang;
      setTranscript('');
      setLocalizationResult(null);

      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Speech recognition start error:', error);
      }
    } else {
      console.error('Speech recognition is not supported in this browser.');
    }
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  // Mouse tracking for visual aura
  useEffect(() => {
    const handleMouseMove = (e) =>
      setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener('mousemove', handleMouseMove);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const languageOptions = [
    { code: 'hi', name: 'Hindi' },
    { code: 'mr', name: 'Marathi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'te', name: 'Telugu' },
    { code: 'ta', name: 'Tamil' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'kn', name: 'Kannada' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'ur', name: 'Urdu' },
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' }
  ];

  const getLanguageName = (code) => {
    const lang = languageOptions.find((opt) => opt.code === code);
    return lang ? lang.name : code;
  };

  // --- Vocalization Synthesis ---
  const handleListenTranslation = (textToSpeak) => {
    if (
      !textToSpeak ||
      !('speechSynthesis' in window) ||
      !browserSpeechSynthRef.current
    ) {
      return;
    }

    browserSpeechSynthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    const voiceMap = {
      hi: 'hi-IN',
      mr: 'mr-IN',
      bn: 'bn-IN',
      te: 'te-IN',
      ta: 'ta-IN',
      gu: 'gu-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      pa: 'pa-IN',
      ur: 'ur-PK',
      en: 'en-US',
      es: 'es-ES',
      fr: 'fr-FR',
      de: 'de-DE'
    };

    utterance.lang = voiceMap[targetLanguage] || targetLanguage;
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    browserSpeechSynthRef.current.speak(utterance);
  };

  // --- Pipeline Handlers (Updated API Integration) ---

  const handleLiveTranslate = async (sourceText) => {
    if (!sourceText.trim()) return;

    setIsProcessingAudio(true);
    setLocalizationResult(null);

    try {
      const result = await translateDocument(
        sourceText,
        targetLanguage,
        sourceLanguage
      );

      const outputText =
        result.translatedText || result.translatedContent;

      if (!outputText) {
        throw new Error('Translation response is empty.');
      }

      setLocalizationResult({
        transcribedText: sourceText,
        translatedText: outputText
      });
    } catch (err) {
      console.error('Live Translation Error:', err);
    } finally {
      setIsProcessingAudio(false);
    }
  };

  const handleServerLocalize = async () => {
    if (!selectedAudioFile) return;

    setIsProcessingAudio(true);
    setLocalizationResult(null);

    try {
      const result = await localizeAudio(
        selectedAudioFile,
        targetLanguage,
        sourceLanguage
      );

      const outputText =
        result.translatedText || result.translatedContent;

      if (!outputText) {
        throw new Error('Audio localization response is empty.');
      }

      setLocalizationResult({
        transcribedText: result.transcribedText,
        translatedText: outputText
      });
    } catch (err) {
      console.error('Server Pipeline Error:', err);
    } finally {
      setIsProcessingAudio(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (isListening) stopListening();

      setTranscript('');
      setSelectedAudioFile(file);
      setLocalizationResult(null);
    }
  };

  // Icons
  const IconBack = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );

  const IconMic = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );

  const IconUpload = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );

  const IconPlay = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );

  const IconStop = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="6" width="12" height="12" />
    </svg>
  );

  return (
    <div
      className="app-shell"
      style={{
        '--m-x': mousePos.x + 'px',
        '--m-y': mousePos.y + 'px'
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

        :root {
          --bg-base: #020617;
          --bg-card: rgba(15, 23, 42, 0.6);
          --primary: #3b82f6;
          --primary-glow: rgba(59, 130, 246, 0.4);
          --accent: #06b6d4;
          --text-muted: #64748b;
          --border: rgba(255, 255, 255, 0.08);
          --glass-shine: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        .app-shell {
          background-color: var(--bg-base);
          color: #f8fafc;
          font-family: 'Plus Jakarta Sans', sans-serif;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        .app-shell::before {
          content: '';
          position: fixed;
          inset: 0;
          background: radial-gradient(800px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.06), transparent 80%);
          z-index: 1;
          pointer-events: none;
        }

        .mesh-surface {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image: radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.08) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(99, 102, 241, 0.08) 0%, transparent 40%);
        }

        .grid-blueprint {
          position: fixed;
          inset: 0;
          z-index: 1;
          background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
          opacity: 0.4;
        }

        main {
          position: relative;
          z-index: 10;
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px 32px;
        }

        .nav-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 64px;
        }

        .back-link {
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: #f8fafc;
          padding: 12px 20px;
          border-radius: 100px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: 0.3s;
        }

        .back-link:hover {
          border-color: var(--primary);
          transform: translateX(-4px);
          box-shadow: 0 0 20px var(--primary-glow);
        }

        .brand-status h1 {
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          background: #22c55e;
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
          box-shadow: 0 0 8px #22c55e;
        }

        .workspace-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 32px;
          margin-bottom: 40px;
        }

        .console-panel {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 32px;
          padding: 32px;
          backdrop-filter: blur(24px);
          display: flex;
          flex-direction: column;
          gap: 24px;
          transition: 0.4s;
          background-image: var(--glass-shine);
          position: relative;
        }

        .module-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--accent);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .input-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mic-trigger {
          width: 100%;
          padding: 20px;
          border-radius: 16px;
          border: none;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: 0.3s;
          color: white;
        }

        .mic-trigger.idle {
          background: var(--primary);
          box-shadow: 0 10px 20px -5px var(--primary-glow);
        }

        .mic-trigger.recording {
          background: #ef4444;
          animation: pulse-red 2s infinite;
        }

        @keyframes pulse-red {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }

        .file-drop {
          border: 2px dashed var(--border);
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          cursor: pointer;
          transition: 0.3s;
        }

        .pill-select {
          background: #0f172a;
          border: 1px solid var(--border);
          color: white;
          padding: 12px 16px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.85rem;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 4.5l3 3 3-3'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
        }

        .text-view {
          background: rgba(0,0,0,0.2);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 20px;
          min-height: 120px;
          font-size: 1.05rem;
          line-height: 1.6;
          color: #e2e8f0;
        }

        .playback-console {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid var(--primary);
          border-radius: 24px;
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .playback-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: none;
          background: white;
          color: var(--bg-base);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 0 20px var(--primary-glow);
        }

        .playback-btn:hover {
          transform: scale(1.1);
          background: var(--accent);
          color: white;
        }

        .btn-action {
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: #f8fafc;
          padding: 14px 24px;
          border-radius: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          font-size: 0.9rem;
          transition: 0.2s;
        }

        .btn-action:hover {
          border-color: var(--primary);
          background: #fff;
          color: #000;
        }

        .waveform {
          display: flex;
          align-items: center;
          gap: 3px;
          height: 30px;
        }

        .wave-bar {
          width: 3px;
          height: 100%;
          background: var(--accent);
          border-radius: 2px;
        }

        .wave-bar.anim {
          animation: wave 1.2s infinite ease-in-out;
        }

        @keyframes wave {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }

        .loading-curtain {
          position: absolute;
          inset: 0;
          background: rgba(2, 6, 23, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 32px;
          z-index: 20;
          backdrop-filter: blur(8px);
        }

        @media (max-width: 1100px) {
          .workspace-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="mesh-surface"></div>
      <div className="grid-blueprint"></div>

      <main>
        <header className="nav-header">
          <button className="back-link" onClick={() => navigate('/')}>
            <IconBack /> Dashboard Home
          </button>

          <div className="brand-status">
            <h1>
              LearnBridge AI <span style={{ color: 'var(--primary)' }}>AI</span>
            </h1>
            <div style={{
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              <span className="status-dot"></span> Neural Audio Workspace
            </div>
          </div>

          <div className="module-tag" style={{ color: '#fff', fontSize: '0.6rem' }}>
            Session: {Math.random().toString(16).slice(2, 8).toUpperCase()}
          </div>
        </header>

        <section className="workspace-grid">
          {/* Module 1: Perception */}
          <div className="console-panel">
            <div className="panel-meta" style={{
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <span className="module-tag">Signal Capture</span>

              {isListening && (
                <div className="waveform">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="wave-bar anim"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    ></div>
                  ))}
                </div>
              )}
            </div>

            <div className="input-card">
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                marginBottom: '8px'
              }}>
                Method A: Live Neural Capture 🎙️
              </p>

              <button
                className={`mic-trigger ${isListening ? 'recording' : 'idle'}`}
                onClick={isListening ? stopListening : () => startListening('en-US')}
                disabled={isProcessingAudio}
              >
                <IconMic /> {isListening ? 'Listening...' : 'Initiate Mic Stream'}
              </button>
            </div>

            <div className="input-card">
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                marginBottom: '8px'
              }}>
                Method B: Asset Ingestion 📁
              </p>

              <input
                type="file"
                id="audio-upload"
                hidden
                onChange={handleFileChange}
                accept="audio/*"
              />

              <label htmlFor="audio-upload" className="file-drop">
                <IconUpload style={{
                  margin: '0 auto 12px',
                  display: 'block',
                  color: 'var(--primary)'
                }} />

                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  {selectedAudioFile
                    ? selectedAudioFile.name
                    : 'Inject audio archive'}
                </p>

                <small style={{ color: 'var(--text-muted)' }}>
                  Formats: WAV, MP3, M4A
                </small>
              </label>

              {selectedAudioFile && (
                <button
                  className="btn-action"
                  style={{
                    marginTop: '8px',
                    justifyContent: 'center',
                    borderColor: 'var(--primary)'
                  }}
                  onClick={handleServerLocalize}
                  disabled={isProcessingAudio}
                >
                  Execute Asset Pipeline
                </button>
              )}
            </div>

            <div className="input-card" style={{ marginTop: 'auto' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px'
              }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}>
                  <label style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)'
                  }}>
                    Source Signal
                  </label>

                  <select
                    className="pill-select"
                    value={sourceLanguage}
                    onChange={(e) => setSourceLanguage(e.target.value)}
                  >
                    {languageOptions.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}>
                  <label style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)'
                  }}>
                    Synthesis Target
                  </label>

                  <select
                    className="pill-select"
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                  >
                    {languageOptions.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {transcript && !isListening && (
                <button
                  className="btn-action"
                  style={{
                    marginTop: '12px',
                    background: 'var(--primary)',
                    color: 'white',
                    border: 'none',
                    justifyContent: 'center'
                  }}
                  onClick={() => handleLiveTranslate(transcript)}
                  disabled={isProcessingAudio}
                >
                  Execute Real-time Synthesis
                </button>
              )}
            </div>
          </div>

          {/* Module 2: Synthesis */}
          <div className="console-panel">
            {isProcessingAudio && (
              <div className="loading-curtain">
                <div style={{ textAlign: 'center' }}>
                  <div className="waveform" style={{
                    height: '40px',
                    justifyContent: 'center',
                    marginBottom: '20px'
                  }}>
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="wave-bar anim"
                        style={{
                          width: '4px',
                          background: 'var(--primary)',
                          animationDelay: `${i * 0.05}s`
                        }}
                      ></div>
                    ))}
                  </div>

                  <div className="module-tag" style={{ color: '#fff' }}>
                    Synthesizing Voice Model...
                  </div>
                </div>
              </div>
            )}

            <div className="panel-meta">
              <span className="module-tag">Input Signal Perception</span>
            </div>

            <div className="text-view">
              {transcript || (
                localizationResult
                  ? localizationResult.transcribedText
                  : <p style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                      fontStyle: 'italic'
                    }}>
                      Awaiting signal...
                    </p>
              )}
            </div>

            <div className="panel-meta">
              <span className="module-tag">Neural Mapping</span>
              <span style={{
                fontSize: '0.65rem',
                color: 'var(--text-muted)'
              }}>
                Target Model: {getLanguageName(targetLanguage)}
              </span>
            </div>

            <div className="text-view" style={{
              borderLeft: '4px solid var(--primary)'
            }}>
              {localizationResult ? (
                <p style={{ fontWeight: 600 }}>
                  {localizationResult.translatedText}
                </p>
              ) : (
                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem'
                }}>
                  Synthesis pending...
                </p>
              )}
            </div>

            {localizationResult && (
              <div className="playback-console animate-fadeIn">
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}>
                  <span className="module-tag" style={{ fontSize: '0.6rem' }}>
                    Synthesized Playback
                  </span>

                  <div style={{
                    fontSize: '0.85rem',
                    color: 'white',
                    fontWeight: 800
                  }}>
                    SIGNAL READY
                  </div>
                </div>

                <button
                  className="playback-btn"
                  onClick={() => {
                    if (isSpeaking) {
                      browserSpeechSynthRef.current?.cancel();
                      setIsSpeaking(false);
                    } else {
                      handleListenTranslation(
                        localizationResult.translatedText
                      );
                    }
                  }}
                  title="Play/Stop Synthesis"
                >
                  {isSpeaking ? <IconStop /> : <IconPlay />}
                </button>
              </div>
            )}

            <div style={{
              marginTop: 'auto',
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              opacity: 0.4
            }}>
              <span className="module-tag" style={{ fontSize: '0.6rem' }}>
                Synthesis Node v3.3.1
              </span>

              <span className="module-tag" style={{ fontSize: '0.6rem' }}>
                Target: {targetLanguage.toUpperCase()}
              </span>
            </div>
          </div>
        </section>

        <footer style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid var(--border)',
          padding: '30px 0',
          color: 'var(--text-muted)',
          fontSize: '0.75rem'
        }}>
          <div>© 2026 SAFE HORIZON • NEURAL LOCALIZATION HUB</div>
          <span>END-TO-END ENCRYPTED</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
