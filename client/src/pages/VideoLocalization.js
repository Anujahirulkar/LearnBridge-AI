// // // // // src/pages/VideoLocalization.js
// // // // import React, { useState } from 'react';
// // // // import { useNavigate } from 'react-router-dom';
// // // // import { localizeVideo } from '../services/api'; 
// // // // import './VideoLocalization.css'; 

// // // // function VideoLocalization() {
// // // //   const navigate = useNavigate();
// // // //   const [selectedVideoFile, setSelectedVideoFile] = useState(null);
// // // //   const [targetLanguage, setTargetLanguage] = useState('hi');
// // // //   const [sourceVideoLanguage, setSourceVideoLanguage] = useState('en'); 
// // // //   const [localizationResult, setLocalizationResult] = useState(null);
// // // //   const [isProcessingVideo, setIsProcessingVideo] = useState(false);

// // // //   // --- TARGETED LANGUAGE LIST (22+ Languages) ---
// // // //   const languageOptions = [
// // // //     // Indian Languages
// // // //     { code: 'hi', name: 'Hindi' }, 
// // // //     { code: 'mr', name: 'Marathi' },
// // // //     { code: 'bn', name: 'Bengali (Bangla)' }, 
// // // //     { code: 'te', name: 'Telugu' },
// // // //     { code: 'ta', name: 'Tamil' }, 
// // // //     { code: 'gu', name: 'Gujarati' },
// // // //     { code: 'kn', name: 'Kannada' }, 
// // // //     { code: 'ml', name: 'Malayalam' },
// // // //     { code: 'pa', name: 'Punjabi' }, 
// // // //     { code: 'or', name: 'Odia (Oriya)' },
// // // //     { code: 'as', name: 'Assamese' }, 
// // // //     { code: 'ur', name: 'Urdu' },
// // // //     // International Languages
// // // //     { code: 'en', name: 'English' }, 
// // // //     { code: 'es', name: 'Spanish' },
// // // //     { code: 'fr', name: 'French' }, 
// // // //     { code: 'de', 'name': 'German' },
// // // //     { code: 'zh', 'name': 'Chinese (Mandarin)' },
// // // //   ];
// // // //   // ---------------------------------------------


// // // //   // Helper to display full language name in the UI
// // // //   const getLanguageName = (code) => {
// // // //     const lang = languageOptions.find(opt => opt.code === code);
// // // //     return lang ? lang.name : code;
// // // //   };

// // // //   const handleFileChange = (event) => {
// // // //     const file = event.target.files[0];
// // // //     if (file) {
// // // //       setSelectedVideoFile(file);
// // // //       setLocalizationResult(null);
// // // //     }
// // // //   };

// // // //   const handleDragOver = (event) => {
// // // //     event.preventDefault();
// // // //   };

// // // //   const handleDrop = (event) => {
// // // //     event.preventDefault();
// // // //     const file = event.dataTransfer.files[0];
// // // //     if (file) {
// // // //       handleFileChange({ target: { files: [file] } });
// // // //     }
// // // //   };

// // // //   const handleLocalizeVideo = async () => {
// // // //     if (!selectedVideoFile) {
// // // //       alert('Please upload a video file first.');
// // // //       return;
// // // //     }
// // // //     if (!targetLanguage || !sourceVideoLanguage) {
// // // //       alert('Please select both source and target languages.');
// // // //       return;
// // // //     }

// // // //     setIsProcessingVideo(true);
// // // //     setLocalizationResult(null);

// // // //     try {
// // // //       // Pass the video file, target language, and source language to the server
// // // //       const result = await localizeVideo(selectedVideoFile, targetLanguage, sourceVideoLanguage);
      
// // // //       setLocalizationResult({
// // // //         transcribedText: result.transcribedText,
// // // //         translatedSubtitles: result.translatedSubtitles, // Subtitles text
// // // //         audioUrl: result.audioUrl, // New translated audio track URL (if generated)
// // // //         downloadLink: result.downloadLink,
// // // //       });
      
// // // //     } catch (error) {
// // // //         console.error('Video Localization Error:', error);
// // // //         alert(`Video Localization failed. Server returned: ${error.message}`);
// // // //     } finally {
// // // //         setIsProcessingVideo(false);
// // // //     }
// // // //   };

// // // //   // Function to create a downloadable Blob for the subtitles
// // // //   const createSrtBlob = (subtitleText) => {
// // // //     return new Blob([subtitleText], { type: 'text/plain;charset=utf-8' });
// // // //   };


// // // //   return (
// // // //     <div className="video-localization-page">
// // // //       <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
// // // //       <h2 className="page-title">AI-Powered Video Localization</h2>
// // // //       <p className="page-subtitle">
// // // //         Generate accurate subtitles and translated audio tracks using Gemini AI.
// // // //       </p>

// // // //       <div className="info-badges">
// // // //         <span className="badge">🎬 Multimodal AI</span>
// // // //         <span className="badge">📝 Subtitle Generation</span>
// // // //         <span className="badge">🌐 Multi-language Support</span>
// // // //       </div>

// // // //       <div className="steps-indicator">
// // // //         <div className="step active">1 Upload</div>
// // // //         <div className="step">2 Language</div>
// // // //         <div className="step">3 Process</div>
// // // //         <div className="step">4 Download</div>
// // // //       </div>

// // // //       <div className="localization-section">
// // // //         {/* === LEFT BOX: INPUT === */}
// // // //         <div className="upload-box" onDragOver={handleDragOver} onDrop={handleDrop}>
// // // //           <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
// // // //             1. Upload Video File
// // // //           </h3>

// // // //           <input
// // // //             type="file"
// // // //             id="video-upload"
// // // //             hidden
// // // //             onChange={handleFileChange}
// // // //             accept="video/mp4,video/avi,video/mov"
// // // //           />
// // // //           <label htmlFor="video-upload" className="drop-area">
// // // //             <span className="icon">▶️</span>
// // // //             <p>Drop your video file here</p>
// // // //             <small>or click to browse files</small>
// // // //             <ul>
// // // //               <li>• MP4, MOV support</li>
// // // //               <li>• Maximum 500MB (GCS required for large files)</li>
// // // //             </ul>
// // // //           </label>
// // // //           {selectedVideoFile && (
// // // //             <div className="uploaded-file-details">
// // // //               <h4>{selectedVideoFile.name}</h4>
// // // //               <p>Size: {(selectedVideoFile.size / (1024 * 1024)).toFixed(2)} MB</p>
// // // //               <div className="file-ready-status">
// // // //                 <span className="checkmark">✅</span> Video file ready for processing
// // // //               </div>
// // // //             </div>
// // // //           )}

// // // //           <div className="target-language-selector mt-6">
// // // //             <label htmlFor="source-video-lang">Source Video Language</label>
// // // //             <select
// // // //               id="source-video-lang"
// // // //               value={sourceVideoLanguage}
// // // //               onChange={(e) => setSourceVideoLanguage(e.target.value)}
// // // //             >
// // // //               <option value="">Select source language...</option>
// // // //               {languageOptions.map(lang => (
// // // //                 <option key={lang.code} value={lang.code}>{lang.name}</option>
// // // //               ))}
// // // //             </select>
// // // //           </div>
          
// // // //           <div className="target-language-selector mt-4">
// // // //             <label htmlFor="subtitle-target-lang">Target Language (Translation)</label>
// // // //             <select
// // // //               id="subtitle-target-lang"
// // // //               value={targetLanguage}
// // // //               onChange={(e) => setTargetLanguage(e.target.value)}
// // // //             >
// // // //               <option value="">Select target language...</option>
// // // //               {languageOptions.map(lang => (
// // // //                 <option key={lang.code} value={lang.code}>{lang.name}</option>
// // // //               ))}
// // // //             </select>
// // // //           </div>
// // // //           <button className="btn-primary mt-6 w-full" onClick={handleLocalizeVideo} disabled={isProcessingVideo || !selectedVideoFile || !targetLanguage || !sourceVideoLanguage}>
// // // //             <span className="icon">⚙️</span> {isProcessingVideo ? 'Processing Video...' : 'Localize Video'}
// // // //           </button>
// // // //         </div>

// // // //         {/* === RIGHT BOX: RESULTS === */}
// // // //         <div className="localization-results-box">
// // // //           <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
// // // //             2. Localization Results
// // // //           </h3>
          
// // // //           {isProcessingVideo && (
// // // //             <div className="processing-indicator">
// // // //               <span className="icon spinning">⏳</span>
// // // //               <p>Processing Video</p>
// // // //               <small>Transcribing audio and generating translated subtitles...</small>
// // // //             </div>
// // // //           )}
// // // //           {localizationResult && !isProcessingVideo && (
// // // //             <>
// // // //               {/* Optional Audio Player for the new dubbed audio (if generated) */}
// // // //               {localizationResult.audioUrl && (
// // // //                   <div className="mb-4">
// // // //                       <h4 className='text-sm mb-1' style={{color: 'var(--accent-white)', fontWeight: 600}}>Translated Audio Track</h4>
// // // //                       <audio controls src={localizationResult.audioUrl} className="w-full">
// // // //                           Your browser does not support the audio element.
// // // //                       </audio>
// // // //                   </div>
// // // //               )}


// // // //               <h4 className='text-sm mb-1' style={{color: 'var(--accent-white)', fontWeight: 600}}>
// // // //                 Generated Subtitles (Translated)
// // // //               </h4>
// // // //               <div className="localized-text-display mb-6 p-3 overflow-y-auto max-h-[150px]">
// // // //                 {/* Translated Subtitle Content Display */}
// // // //                 <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--text-color-secondary)'}}>
// // // //                     {localizationResult.translatedSubtitles || "Translation result not found. Check server logs."}
// // // //                 </pre>
// // // //               </div>

// // // //               <h4 className='text-sm mb-1' style={{color: 'var(--text-color-secondary)', fontWeight: 400}}>
// // // //                 Source Transcription
// // // //               </h4>
// // // //               <div className="localized-text-display mb-6 p-3 overflow-y-auto max-h-[100px]" style={{backgroundColor: 'var(--bg-deep-dark)'}}>
// // // //                 <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--text-color-dim)'}}>
// // // //                     {localizationResult.transcribedText || "Transcription not returned."}
// // // //                 </pre>
// // // //               </div>


// // // //               {/* Download Button - for the Subtitle File (.SRT) */}
// // // //               <a 
// // // //                 href={URL.createObjectURL(createSrtBlob(localizationResult.translatedSubtitles))}
// // // //                 download={`subtitles_${targetLanguage}.srt`}
// // // //                 className="btn-success mt-4 w-full text-center"
// // // //               >
// // // //                 <span className="icon">⬇️</span> Download Subtitles (.SRT)
// // // //               </a>
// // // //             </>
// // // //           )}
// // // //           {!localizationResult && !isProcessingVideo && (
// // // //             <div className="placeholder">
// // // //               <span className="icon">🎥</span>
// // // //               <p>Ready for Video Processing</p>
// // // //               <small>Upload a video file to generate professional subtitles.</small>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default VideoLocalization;

// // // // src/pages/VideoLocalization.js
// // // import React, { useState } from 'react';
// // // import { useNavigate } from 'react-router-dom';
// // // import { localizeVideo } from '../services/api';
// // // import './VideoLocalization.css';

// // // function VideoLocalization() {
// // //   const navigate = useNavigate();
// // //   // Changed state to hold URL string
// // //   const [videoUrl, setVideoUrl] = useState(''); 
// // //   const [targetLanguage, setTargetLanguage] = useState('hi');
// // //   const [sourceVideoLanguage, setSourceVideoLanguage] = useState('en'); 
// // //   const [localizationResult, setLocalizationResult] = useState(null);
// // //   const [isProcessingVideo, setIsProcessingVideo] = useState(false);

// // //   // --- TARGETED LANGUAGE LIST (22+ Languages) ---
// // //   const languageOptions = [
// // //     // Indian Languages
// // //     { code: 'hi', name: 'Hindi' }, 
// // //     { code: 'mr', name: 'Marathi' },
// // //     { code: 'bn', name: 'Bengali (Bangla)' }, 
// // //     { code: 'te', name: 'Telugu' },
// // //     { code: 'ta', name: 'Tamil' }, 
// // //     { code: 'gu', name: 'Gujarati' },
// // //     { code: 'kn', name: 'Kannada' }, 
// // //     { code: 'ml', name: 'Malayalam' },
// // //     { code: 'pa', name: 'Punjabi' }, 
// // //     { code: 'or', name: 'Odia (Oriya)' },
// // //     { code: 'as', name: 'Assamese' }, 
// // //     { code: 'ur', name: 'Urdu' },
// // //     // International Languages
// // //     { code: 'en', name: 'English' }, 
// // //     { code: 'es', name: 'Spanish' },
// // //     { code: 'fr', name: 'French' }, 
// // //     { code: 'de', 'name': 'German' },
// // //     { code: 'zh', 'name': 'Chinese (Mandarin)' },
// // //   ];
// // //   // ---------------------------------------------


// // //   // Helper to display full language name in the UI
// // //   const getLanguageName = (code) => {
// // //     const lang = languageOptions.find(opt => opt.code === code);
// // //     return lang ? lang.name : code;
// // //   };

// // //   const handleLocalizeVideo = async () => {
// // //     if (!videoUrl) {
// // //       alert('Please enter a YouTube video URL.');
// // //       return;
// // //     }
// // //     if (!targetLanguage || !sourceVideoLanguage) {
// // //       alert('Please select both source and target languages.');
// // //       return;
// // //     }

// // //     setIsProcessingVideo(true);
// // //     setLocalizationResult(null);

// // //     try {
// // //       // NOTE: Passing URL string to the API service
// // //       const result = await localizeVideo(videoUrl, targetLanguage, sourceVideoLanguage);
      
// // //       setLocalizationResult({
// // //         jobId: result.jobId,
// // //         transcribedText: result.transcribedText,
// // //         translatedSubtitles: result.translatedSubtitles, 
// // //         audioUrl: result.audioUrl, 
// // //         downloadLink: result.downloadLink,
// // //       });
      
// // //       // Show success status
// // //       alert(`Processing Job Submitted! Check the results area.`);

// // //     } catch (error) {
// // //         console.error('Video Localization Error:', error);
// // //         alert(`Video Localization failed. Server returned: ${error.message}`);
// // //     } finally {
// // //         setIsProcessingVideo(false);
// // //     }
// // //   };

// // //   // Function to create a downloadable Blob for the subtitles (Needed for download link)
// // //   const createSrtBlob = (subtitleText) => {
// // //     return new Blob([subtitleText], { type: 'text/plain;charset=utf-8' });
// // //   };


// // //   return (
// // //     <div className="video-localization-page">
// // //       <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
// // //       <h2 className="page-title">AI-Powered Video Dubbing (YouTube Ready)</h2>
// // //       <p className="page-subtitle">
// // //         Paste a YouTube URL to automatically transcribe and translate the audio track into subtitles.
// // //       </p>

// // //       <div className="info-badges">
// // //         <span className="badge">🎬 Download & STT</span>
// // //         <span className="badge">📝 Gemini Translation</span>
// // //         <span className="badge">🌐 URL Submission</span>
// // //       </div>

// // //       <div className="steps-indicator">
// // //         <div className="step active">1 URL Input</div>
// // //         <div className="step">2 Translate</div>
// // //         <div className="step">3 Process</div>
// // //         <div className="step">4 Download</div>
// // //       </div>

// // //       <div className="localization-section">
// // //         {/* === LEFT BOX: INPUT === */}
// // //         <div className="upload-box">
// // //           <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
// // //             1. Enter YouTube URL
// // //           </h3>

// // //           {/* URL Input Field */}
// // //           <div className="mb-6">
// // //               <label htmlFor="video-url-input" className="text-sm font-medium mb-2 block" style={{color: 'var(--text-color-secondary)'}}>YouTube Link</label>
// // //               <input
// // //                 id="video-url-input"
// // //                 type="url"
// // //                 placeholder="e.g., https://youtube.com/watch?v=kYJz2bYq-9U"
// // //                 value={videoUrl}
// // //                 onChange={(e) => setVideoUrl(e.target.value)}
// // //                 className="w-full p-3 rounded-lg border-2 border-gray-600 focus:border-blue-500"
// // //                 style={{backgroundColor: 'var(--bg-deep-dark)', color: 'var(--accent-white)'}}
// // //               />
// // //               <small className="mt-2 block" style={{color: 'var(--text-color-secondary)'}}>*Server uses yt-dlp to extract audio.</small>
// // //           </div>
          

// // //           <div className="target-language-selector mt-6">
// // //             <label htmlFor="source-video-lang">Source Video Language</label>
// // //             <select
// // //               id="source-video-lang"
// // //               value={sourceVideoLanguage}
// // //               onChange={(e) => setSourceVideoLanguage(e.target.value)}
// // //             >
// // //               <option value="">Select source language...</option>
// // //               {languageOptions.map(lang => (
// // //                 <option key={lang.code} value={lang.code}>{lang.name}</option>
// // //               ))}
// // //             </select>
// // //           </div>
          
// // //           <div className="target-language-selector mt-4">
// // //             <label htmlFor="subtitle-target-lang">Target Language (Subtitles)</label>
// // //             <select
// // //               id="subtitle-target-lang"
// // //               value={targetLanguage}
// // //               onChange={(e) => setTargetLanguage(e.target.value)}
// // //             >
// // //               <option value="">Select target language...</option>
// // //               {languageOptions.map(lang => (
// // //                 <option key={lang.code} value={lang.code}>{lang.name}</option>
// // //               ))}
// // //             </select>
// // //           </div>
// // //           <button className="btn-primary mt-6 w-full" onClick={handleLocalizeVideo} disabled={isProcessingVideo || !videoUrl || !targetLanguage || !sourceVideoLanguage}>
// // //             <span className="icon">⚙️</span> {isProcessingVideo ? 'Processing Video...' : 'Generate Subtitles'}
// // //           </button>
// // //         </div>

// // //         {/* === RIGHT BOX: RESULTS === */}
// // //         <div className="localization-results-box">
// // //           <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
// // //             2. Localization Results
// // //           </h3>
          
// // //           {isProcessingVideo && (
// // //             <div className="processing-indicator">
// // //               <span className="icon spinning">⏳</span>
// // //               <p>Downloading and Analyzing Video...</p>
// // //               <small>This may take several minutes depending on video length.</small>
// // //             </div>
// // //           )}
// // //           {localizationResult && !isProcessingVideo && (
// // //             <>
// // //               <h4 className='text-sm mb-1' style={{color: 'var(--accent-white)', fontWeight: 600}}>
// // //                 Source Transcription
// // //               </h4>
// // //               <div className="localized-text-display mb-4 p-3 overflow-y-auto max-h-[150px]">
// // //                 <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--text-color-secondary)'}}>
// // //                     {localizationResult.transcribedText || "Transcription not returned."}
// // //                 </pre>
// // //               </div>


// // //               <h4 className='text-sm mb-1' style={{color: 'var(--accent-white)', fontWeight: 600}}>
// // //                 Translated Subtitles ({getLanguageName(targetLanguage)})
// // //               </h4>
// // //               <div className="localized-text-display mb-6 p-3 overflow-y-auto max-h-[150px]" style={{backgroundColor: 'var(--bg-card)'}}>
// // //                 <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--accent-white)'}}>
// // //                     {localizationResult.translatedSubtitles || "Translation result not found. Check server logs."}
// // //                 </pre>
// // //               </div>

// // //               {/* Download Button - for the Subtitle File (.SRT) */}
// // //               {localizationResult.translatedSubtitles && (
// // //                   <a 
// // //                     href={URL.createObjectURL(createSrtBlob(localizationResult.translatedSubtitles))}
// // //                     download={`subtitles_${targetLanguage}.srt`}
// // //                     className="btn-success mt-4 w-full text-center"
// // //                   >
// // //                     <span className="icon">⬇️</span> Download Subtitles (.SRT)
// // //                   </a>
// // //               )}
// // //             </>
// // //           )}
// // //           {!localizationResult && !isProcessingVideo && (
// // //             <div className="placeholder">
// // //               <span className="icon">🎥</span>
// // //               <p>Ready for Dubbing</p>
// // //               <small>Paste a URL and start the dubbing job.</small>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default VideoLocalization;










// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { localizeVideo } from '../services/api';
// import './VideoLocalization.css';

// function VideoLocalization() {
//   const navigate = useNavigate();
//   const [videoUrl, setVideoUrl] = useState(''); 
//   const [targetLanguage, setTargetLanguage] = useState('hi');
//   const [sourceVideoLanguage, setSourceVideoLanguage] = useState('en'); 
//   const [localizationResult, setLocalizationResult] = useState(null);
//   const [isProcessingVideo, setIsProcessingVideo] = useState(false);
  
//   // Track independent speech status for both sections
//   const [isSpeakingSource, setIsSpeakingSource] = useState(false);
//   const [isSpeakingTarget, setIsSpeakingTarget] = useState(false);

//   const languageOptions = [
//     { code: 'hi', name: 'Hindi' }, 
//     { code: 'mr', name: 'Marathi' },
//     { code: 'bn', name: 'Bengali (Bangla)' }, 
//     { code: 'te', name: 'Telugu' },
//     { code: 'ta', name: 'Tamil' }, 
//     { code: 'gu', name: 'Gujarati' },
//     { code: 'kn', name: 'Kannada' }, 
//     { code: 'ml', name: 'Malayalam' },
//     { code: 'pa', name: 'Punjabi' }, 
//     { code: 'or', name: 'Odia (Oriya)' },
//     { code: 'as', name: 'Assamese' }, 
//     { code: 'ur', name: 'Urdu' },
//     { code: 'en', name: 'English' }, 
//     { code: 'es', name: 'Spanish' },
//     { code: 'fr', name: 'French' }, 
//     { code: 'de', name: 'German' },
//     { code: 'zh', name: 'Chinese (Mandarin)' },
//   ];

//   // --- TTS Function with Language and State Logic ---
//   // --- FIXED TTS FUNCTION ---
//   const handleReadAloud = (text, langCode, setSpeechState) => {
//     if (!text) return;

//     // 1. If currently speaking, stop EVERYTHING
//     if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
//       window.speechSynthesis.cancel();
      
//       // CRITICAL: Manually reset both states so the icons update immediately
//       setIsSpeakingSource(false);
//       setIsSpeakingTarget(false);

//       // If the user was clicking 'stop' on the one currently playing, just exit here
//       // We check a small delay to see if the browser actually stopped
//       return;
//     }

//     // 2. Otherwise, start new speech
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.lang = langCode;

//     utterance.onstart = () => {
//       setSpeechState(true);
//     };

//     utterance.onend = () => {
//       setIsSpeakingSource(false);
//       setIsSpeakingTarget(false);
//     };

//     utterance.onerror = () => {
//       setIsSpeakingSource(false);
//       setIsSpeakingTarget(false);
//     };

//     window.speechSynthesis.speak(utterance);
//   };

//   const getLanguageName = (code) => {
//     const lang = languageOptions.find(opt => opt.code === code);
//     return lang ? lang.name : code;
//   };

//   const handleLocalizeVideo = async () => {
//     if (!videoUrl) {
//       alert('Please enter a YouTube video URL.');
//       return;
//     }
//     setIsProcessingVideo(true);
//     setLocalizationResult(null);

//     try {
//       const result = await localizeVideo(videoUrl, targetLanguage, sourceVideoLanguage);
//       setLocalizationResult({
//         jobId: result.jobId,
//         transcribedText: result.transcribedText,
//         translatedSubtitles: result.translatedSubtitles, 
//         audioUrl: result.audioUrl, 
//         downloadLink: result.downloadLink,
//       });
//       alert(`Processing Job Submitted! Check the results area.`);
//     } catch (error) {
//         console.error('Video Localization Error:', error);
//         alert(`Video Localization failed. Server returned: ${error.message}`);
//     } finally {
//         setIsProcessingVideo(false);
//     }
//   };

//   const createSrtBlob = (subtitleText) => {
//     return new Blob([subtitleText], { type: 'text/plain;charset=utf-8' });
//   };

//   return (
//     <div className="video-localization-page">
//       <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
//       <h2 className="page-title">AI-Powered Video Dubbing (YouTube Ready)</h2>
//       <p className="page-subtitle">
//         Paste a YouTube URL to automatically transcribe and translate the audio track into subtitles.
//       </p>

//       <div className="info-badges">
//         <span className="badge">🎬 Download & STT</span>
//         <span className="badge">📝 Gemini Translation</span>
//         <span className="badge">🌐 URL Submission</span>
//       </div>

//       <div className="steps-indicator">
//         <div className={`step ${!localizationResult && !isProcessingVideo ? 'active' : ''}`}>1 URL Input</div>
//         <div className={`step ${isProcessingVideo ? 'active' : ''}`}>2 Translate</div>
//         <div className="step">3 Process</div>
//         <div className={`step ${localizationResult ? 'active' : ''}`}>4 Download</div>
//       </div>

//       <div className="localization-section">
//         {/* === LEFT BOX: INPUT === */}
//         <div className="upload-box">
//           <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
//             1. Enter YouTube URL
//           </h3>

//           <div className="mb-6">
//               <label htmlFor="video-url-input" className="text-sm font-medium mb-2 block" style={{color: 'var(--text-color-secondary)'}}>YouTube Link</label>
//               <input
//                 id="video-url-input"
//                 type="url"
//                 placeholder="e.g., https://youtube.com/watch?v=kYJz2bYq-9U"
//                 value={videoUrl}
//                 onChange={(e) => setVideoUrl(e.target.value)}
//                 className="w-full p-3 rounded-lg border-2 border-gray-600 focus:border-blue-500"
//                 style={{backgroundColor: 'var(--bg-deep-dark)', color: 'var(--accent-white)'}}
//               />
//               <small className="mt-2 block" style={{color: 'var(--text-color-secondary)'}}>*Server uses yt-dlp to extract audio.</small>
//           </div>
          
//           <div className="target-language-selector mt-6">
//             <label htmlFor="source-video-lang">Source Video Language</label>
//             <select
//               id="source-video-lang"
//               value={sourceVideoLanguage}
//               onChange={(e) => setSourceVideoLanguage(e.target.value)}
//             >
//               {languageOptions.map(lang => (
//                 <option key={lang.code} value={lang.code}>{lang.name}</option>
//               ))}
//             </select>
//           </div>
          
//           <div className="target-language-selector mt-4">
//             <label htmlFor="subtitle-target-lang">Target Language (Subtitles)</label>
//             <select
//               id="subtitle-target-lang"
//               value={targetLanguage}
//               onChange={(e) => setTargetLanguage(e.target.value)}
//             >
//               {languageOptions.map(lang => (
//                 <option key={lang.code} value={lang.code}>{lang.name}</option>
//               ))}
//             </select>
//           </div>
//           <button className="btn-primary mt-6 w-full" onClick={handleLocalizeVideo} disabled={isProcessingVideo || !videoUrl}>
//             <span className="icon">⚙️</span> {isProcessingVideo ? 'Processing Video...' : 'Generate Subtitles'}
//           </button>
//         </div>

//         {/* === RIGHT BOX: RESULTS === */}
//         <div className="localization-results-box">
//           <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
//             2. Localization Results
//           </h3>
          
//           {isProcessingVideo && (
//             <div className="loading-wave-container">
//               <div className="wave-bars">
//                 {[...Array(5)].map((_, i) => <div key={i} className="wave-bar"></div>)}
//               </div>
//               <div className="processing-text">
//                 AI Analyzing Audio Track
//                 <span className="pulse-dot"></span>
//               </div>
//               <small style={{ color: 'var(--text-color-secondary)', marginTop: '10px', textAlign: 'center' }}>
//                 Downloading YouTube stream and synchronizing Neural Layers...
//               </small>
//             </div>
//           )}

//           {localizationResult && !isProcessingVideo && (
//             <>
//               <div className="flex justify-between items-center mb-1">
//                 <h4 className='text-sm font-semibold' style={{color: 'var(--accent-white)'}}>
//                   Source Transcription
//                 </h4>
//                 <button 
//                   onClick={() => handleReadAloud(localizationResult.transcribedText, sourceVideoLanguage, setIsSpeakingSource)}
//                   style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
//                   title="Read Source"
//                 >
//                   {isSpeakingSource ? '⏹️' : '🔊'}
//                 </button>
//               </div>
//               <div className="localized-text-display mb-4 p-3 overflow-y-auto max-h-[150px]">
//                 <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--text-color-secondary)'}}>
//                     {localizationResult.transcribedText || "Transcription not returned."}
//                 </pre>
//               </div>

//               <div className="flex justify-between items-center mb-1">
//                 <h4 className='text-sm font-semibold' style={{color: 'var(--accent-white)'}}>
//                   Translated Subtitles ({getLanguageName(targetLanguage)})
//                 </h4>
//                 <button 
//                   onClick={() => handleReadAloud(localizationResult.translatedSubtitles, targetLanguage, setIsSpeakingTarget)}
//                   style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
//                   title="Read Translation"
//                 >
//                   {isSpeakingTarget ? '⏹️' : '🔊'}
//                 </button>
//               </div>
//               <div className="localized-text-display mb-6 p-3 overflow-y-auto max-h-[150px]" style={{backgroundColor: 'var(--bg-card)'}}>
//                 <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--accent-white)'}}>
//                     {localizationResult.translatedSubtitles || "Translation result not found."}
//                 </pre>
//               </div>

//               {localizationResult.translatedSubtitles && (
//                   <a 
//                     href={URL.createObjectURL(createSrtBlob(localizationResult.translatedSubtitles))}
//                     download={`subtitles_${targetLanguage}.srt`}
//                     className="btn-success mt-4 w-full text-center"
//                   >
//                     <span className="icon">⬇️</span> Download Subtitles (.SRT)
//                   </a>
//               )}
//             </>
//           )}

//           {!localizationResult && !isProcessingVideo && (
//             <div className="placeholder">
//               <span className="icon">🎥</span>
//               <p>Ready for Dubbing</p>
//               <small>Paste a URL and start the dubbing job.</small>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default VideoLocalization;



// // import React, { useState, useRef } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import YouTube from 'react-youtube'; 
// // import { localizeVideo } from '../services/api';
// // import './VideoLocalization.css';

// // function VideoLocalization() {
// //   const navigate = useNavigate();
// //   const [videoUrl, setVideoUrl] = useState(''); 
// //   const [targetLanguage, setTargetLanguage] = useState('hi');
// //   const [sourceVideoLanguage, setSourceVideoLanguage] = useState('en'); 
// //   const [localizationResult, setLocalizationResult] = useState(null);
// //   const [isProcessingVideo, setIsProcessingVideo] = useState(false);
// //   const [isDubbing, setIsDubbing] = useState(false);
  
// //   const videoPlayerRef = useRef(null);

// //   const languageOptions = [
// //     { code: 'hi', name: 'Hindi' }, { code: 'mr', name: 'Marathi' },
// //     { code: 'bn', name: 'Bengali' }, { code: 'te', name: 'Telugu' },
// //     { code: 'ta', name: 'Tamil' }, { code: 'gu', name: 'Gujarati' },
// //     { code: 'kn', name: 'Kannada' }, { code: 'ml', name: 'Malayalam' },
// //     { code: 'pa', name: 'Punjabi' }, { code: 'en', name: 'English' }
// //   ];

// //   // Extracts ID from standard and shorts URLs
// //   const getVideoId = (url) => {
// //     const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
// //     const match = url.match(regExp);
// //     return (match && match[2].length === 11) ? match[2] : null;
// //   };

// //   const onPlayerReady = (event) => {
// //     videoPlayerRef.current = event.target;
// //   };

// //   const handleStartDubbedVideo = () => {
// //     const text = localizationResult.translatedSubtitles;
// //     if (!text || !videoPlayerRef.current) return;

// //     // 1. Reset Browser Speech and Video state
// //     window.speechSynthesis.cancel();
// //     videoPlayerRef.current.mute(); // Mutes the original audio
// //     videoPlayerRef.current.seekTo(0);
// //     videoPlayerRef.current.playVideo();

// //     // 2. Setup Dubbing Voice
// //     const utterance = new SpeechSynthesisUtterance(text);
// //     utterance.lang = targetLanguage;
    
// //     utterance.onstart = () => setIsDubbing(true);
// //     utterance.onend = () => {
// //       setIsDubbing(false);
// //       videoPlayerRef.current.pauseVideo(); // Stop video when speech ends
// //     };

// //     // 3. Execute synchronized playback
// //     window.speechSynthesis.speak(utterance);
// //   };

// //   const handleLocalizeVideo = async () => {
// //     if (!videoUrl) return alert('Please enter a YouTube video URL.');
// //     setIsProcessingVideo(true);
// //     setLocalizationResult(null);

// //     try {
// //       const result = await localizeVideo(videoUrl, targetLanguage, sourceVideoLanguage);
// //       setLocalizationResult({
// //         translatedSubtitles: result.translatedSubtitles, 
// //       });
// //     } catch (error) {
// //         alert(`Localization failed: ${error.message}`);
// //     } finally {
// //         setIsProcessingVideo(false);
// //     }
// //   };

// //   return (
// //     <div className="video-localization-page">
// //       <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
// //       <h2 className="page-title text-center text-white mb-8">AI Video Dubbing Sanctuary</h2>

// //       <div className="localization-section flex flex-col md:flex-row gap-8">
// //         {/* Step 1: Configuration */}
// //         <div className="upload-box flex-1 p-6 bg-card rounded-2xl shadow-lg border border-border">
// //           <h3 className="text-xl font-semibold mb-4 text-white">1. Configure Dubbing</h3>
// //           <input
// //             type="url"
// //             placeholder="Paste YouTube Link"
// //             value={videoUrl}
// //             onChange={(e) => setVideoUrl(e.target.value)}
// //             className="w-full p-4 rounded-xl border-2 border-slate-700 bg-slate-900 text-white mb-4"
// //           />
// //           <select 
// //             value={targetLanguage} 
// //             onChange={(e) => setTargetLanguage(e.target.value)}
// //             className="w-full p-4 rounded-xl bg-slate-800 text-white mb-6"
// //           >
// //             {languageOptions.map(lang => (
// //               <option key={lang.code} value={lang.code}>{lang.name}</option>
// //             ))}
// //           </select>
// //           <button className="btn-primary w-full py-4 rounded-xl font-bold bg-earth text-white" onClick={handleLocalizeVideo} disabled={isProcessingVideo}>
// //             {isProcessingVideo ? 'Analyzing Audio...' : 'Prepare Dubbing'}
// //           </button>
// //         </div>

// //         {/* Step 2: Dubbed Result */}
// //         <div className="localization-results-box flex-1 p-6 bg-card rounded-2xl shadow-lg border border-border min-h-[400px]">
// //           {isProcessingVideo && (
// //             <div className="flex flex-col items-center justify-center h-full">
// //               <div className="animate-pulse text-sage text-4xl mb-4">⚙️</div>
// //               <p className="text-white font-medium">Neural Translation in Progress...</p>
// //             </div>
// //           )}

// //           {localizationResult && !isProcessingVideo && (
// //             <div className="dubbing-display">
// //               <div className="video-frame rounded-2xl overflow-hidden shadow-2xl mb-6 bg-black aspect-video">
// //                 <YouTube 
// //                   videoId={getVideoId(videoUrl)} 
// //                   onReady={onPlayerReady}
// //                   className="w-full h-full"
// //                   opts={{ 
// //                     width: '100%', 
// //                     height: '100%', 
// //                     playerVars: { 
// //                       controls: 1, // Keep controls visible but muted
// //                       rel: 0,
// //                       autoplay: 0 
// //                     } 
// //                   }} 
// //                 />
// //               </div>
              
// //               <button 
// //                 className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${isDubbing ? 'bg-red-500 text-white' : 'bg-sage text-white hover:opacity-90'}`}
// //                 onClick={handleStartDubbedVideo}
// //               >
// //                 {isDubbing ? "⏹️ Stop Dubbing" : "▶️ Watch Dubbed Video"}
// //               </button>

// //               <div className="mt-6 p-4 bg-black/30 rounded-xl border border-white/5">
// //                 <p className="text-center text-slate-300 italic text-sm">
// //                    AI Dubbing: {localizationResult.translatedSubtitles}
// //                 </p>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default VideoLocalization;



















































// src/pages/VideoLocalization.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { localizeVideo } from '../services/api';
import './VideoLocalization.css';

function VideoLocalization() {
  const navigate = useNavigate();
  // Changed state to hold URL string
  const [videoUrl, setVideoUrl] = useState(''); 
  const [targetLanguage, setTargetLanguage] = useState('hi');
  const [sourceVideoLanguage, setSourceVideoLanguage] = useState('en'); 
  const [localizationResult, setLocalizationResult] = useState(null);
  const [isProcessingVideo, setIsProcessingVideo] = useState(false);

  // --- TARGETED LANGUAGE LIST (22+ Languages) ---
  const languageOptions = [
    // Indian Languages
    { code: 'hi', name: 'Hindi' }, 
    { code: 'mr', name: 'Marathi' },
    { code: 'bn', name: 'Bengali (Bangla)' }, 
    { code: 'te', name: 'Telugu' },
    { code: 'ta', name: 'Tamil' }, 
    { code: 'gu', name: 'Gujarati' },
    { code: 'kn', name: 'Kannada' }, 
    { code: 'ml', name: 'Malayalam' },
    { code: 'pa', name: 'Punjabi' }, 
    { code: 'or', name: 'Odia (Oriya)' },
    { code: 'as', name: 'Assamese' }, 
    { code: 'ur', name: 'Urdu' },
    // International Languages
    { code: 'en', name: 'English' }, 
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' }, 
    { code: 'de', 'name': 'German' },
    { code: 'zh', 'name': 'Chinese (Mandarin)' },
  ];
  // ---------------------------------------------


  // Helper to display full language name in the UI
  const getLanguageName = (code) => {
    const lang = languageOptions.find(opt => opt.code === code);
    return lang ? lang.name : code;
  };

  const handleLocalizeVideo = async () => {
    if (!videoUrl) {
      alert('Please enter a YouTube video URL.');
      return;
    }
    if (!targetLanguage || !sourceVideoLanguage) {
      alert('Please select both source and target languages.');
      return;
    }

    setIsProcessingVideo(true);
    setLocalizationResult(null);

    try {
      // NOTE: Passing URL string to the API service
      const result = await localizeVideo(videoUrl, targetLanguage, sourceVideoLanguage);
      
      setLocalizationResult({
        jobId: result.jobId,
        transcribedText: result.transcribedText,
        translatedSubtitles: result.translatedSubtitles, 
        audioUrl: result.audioUrl, 
        downloadLink: result.downloadLink,
      });
      
      // Show success status
      alert(`Processing Job Submitted! Check the results area.`);

    } catch (error) {
        console.error('Video Localization Error:', error);
        alert(`Video Localization failed. Server returned: ${error.message}`);
    } finally {
        setIsProcessingVideo(false);
    }
  };

  // Function to create a downloadable Blob for the subtitles (Needed for download link)
  const createSrtBlob = (subtitleText) => {
    return new Blob([subtitleText], { type: 'text/plain;charset=utf-8' });
  };


  return (
    <div className="video-localization-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
      <h2 className="page-title">AI-Powered Video Dubbing (YouTube Ready)</h2>
      <p className="page-subtitle">
        Paste a YouTube URL to automatically transcribe and translate the audio track into subtitles.
      </p>

      <div className="info-badges">
        <span className="badge">🎬 Download & STT</span>
        <span className="badge">📝 Gemini Translation</span>
        <span className="badge">🌐 URL Submission</span>
      </div>

      <div className="steps-indicator">
        <div className="step active">1 URL Input</div>
        <div className="step">2 Translate</div>
        <div className="step">3 Process</div>
        <div className="step">4 Download</div>
      </div>

      <div className="localization-section">
        {/* === LEFT BOX: INPUT === */}
        <div className="upload-box">
          <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
            1. Enter YouTube URL
          </h3>

          {/* URL Input Field */}
          <div className="mb-6">
              <label htmlFor="video-url-input" className="text-sm font-medium mb-2 block" style={{color: 'var(--text-color-secondary)'}}>YouTube Link</label>
              <input
                id="video-url-input"
                type="url"
                placeholder="e.g., https://youtube.com/watch?v=kYJz2bYq-9U"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full p-3 rounded-lg border-2 border-gray-600 focus:border-blue-500"
                style={{backgroundColor: 'var(--bg-deep-dark)', color: 'var(--accent-white)'}}
              />
              <small className="mt-2 block" style={{color: 'var(--text-color-secondary)'}}>*Server uses yt-dlp to extract audio.</small>
          </div>
          

          <div className="target-language-selector mt-6">
            <label htmlFor="source-video-lang">Source Video Language</label>
            <select
              id="source-video-lang"
              value={sourceVideoLanguage}
              onChange={(e) => setSourceVideoLanguage(e.target.value)}
            >
              <option value="">Select source language...</option>
              {languageOptions.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
          
          <div className="target-language-selector mt-4">
            <label htmlFor="subtitle-target-lang">Target Language (Subtitles)</label>
            <select
              id="subtitle-target-lang"
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
            >
              <option value="">Select target language...</option>
              {languageOptions.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
          <button className="btn-primary mt-6 w-full" onClick={handleLocalizeVideo} disabled={isProcessingVideo || !videoUrl || !targetLanguage || !sourceVideoLanguage}>
            <span className="icon">⚙️</span> {isProcessingVideo ? 'Processing Video...' : 'Generate Subtitles'}
          </button>
        </div>

        {/* === RIGHT BOX: RESULTS === */}
        <div className="localization-results-box">
          <h3 className="text-xl font-semibold mb-4 text-center" style={{color: 'var(--accent-white)'}}>
            2. Localization Results
          </h3>
          
          {isProcessingVideo && (
            <div className="processing-indicator">
              <span className="icon spinning">⏳</span>
              <p>Downloading and Analyzing Video...</p>
              <small>This may take several minutes depending on video length.</small>
            </div>
          )}
          {localizationResult && !isProcessingVideo && (
            <>
              <h4 className='text-sm mb-1' style={{color: 'var(--accent-white)', fontWeight: 600}}>
                Source Transcription
              </h4>
              <div className="localized-text-display mb-4 p-3 overflow-y-auto max-h-[150px]">
                <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--text-color-secondary)'}}>
                    {localizationResult.transcribedText || "Transcription not returned."}
                </pre>
              </div>


              <h4 className='text-sm mb-1' style={{color: 'var(--accent-white)', fontWeight: 600}}>
                Translated Subtitles ({getLanguageName(targetLanguage)})
              </h4>
              <div className="localized-text-display mb-6 p-3 overflow-y-auto max-h-[150px]" style={{backgroundColor: 'var(--bg-card)'}}>
                <pre className="text-sm" style={{whiteSpace: 'pre-wrap', fontFamily: 'monospace', color: 'var(--accent-white)'}}>
                    {localizationResult.translatedSubtitles || "Translation result not found. Check server logs."}
                </pre>
              </div>

              {/* Download Button - for the Subtitle File (.SRT) */}
              {localizationResult.translatedSubtitles && (
                  <a 
                    href={URL.createObjectURL(createSrtBlob(localizationResult.translatedSubtitles))}
                    download={`subtitles_${targetLanguage}.srt`}
                    className="btn-success mt-4 w-full text-center"
                  >
                    <span className="icon">⬇️</span> Download Subtitles (.SRT)
                  </a>
              )}
            </>
          )}
          {!localizationResult && !isProcessingVideo && (
            <div className="placeholder">
              <span className="icon">🎥</span>
              <p>Ready for Dubbing</p>
              <small>Paste a URL and start the dubbing job.</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default VideoLocalization;