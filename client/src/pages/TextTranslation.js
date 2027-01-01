

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { translateDocument } from '../services/api';

function TextTranslation() {
  const navigate = useNavigate();
  const [sourceText, setSourceText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('hi'); 
  const [translationResult, setTranslationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false); 
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse tracking for spotlight effect
  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const languageOptions = [
    { code: 'hi', name: 'Hindi' }, { code: 'mr', name: 'Marathi' },
    { code: 'bn', name: 'Bengali' }, { code: 'te', name: 'Telugu' },
    { code: 'ta', name: 'Tamil' }, { code: 'gu', name: 'Gujarati' },
    { code: 'kn', name: 'Kannada' }, { code: 'ml', name: 'Malayalam' },
    { code: 'pa', name: 'Punjabi' }, { code: 'ur', name: 'Urdu' },
    { code: 'sa', name: 'Sanskrit' }, { code: 'en', name: 'English' }, 
    { code: 'es', name: 'Spanish' }, { code: 'fr', name: 'French' }, 
    { code: 'de', name: 'German' }, { code: 'zh', name: 'Chinese' },
  ];

 const handleTranslateText = async () => {
  if (!sourceText.trim()) return;

  setIsLoading(true);
  setTranslationResult(null);

  try {
    const data = await translateDocument(sourceText, targetLanguage);
    setTranslationResult(data);
  } catch (error) {
    console.error('Translation Error:', error);
  } finally {
    setIsLoading(false);
  }
};
  /**
   * ENHANCED TTS: Specifically looks for a matching regional voice
   * Fixes missing audio and ensures correct accent mapping
   */
  const handleGenerateAudio = () => {
    const content = translationResult?.translatedContent;
    if (!content || !('speechSynthesis' in window)) return;

    // 1. Force-stop any current/stuck audio to prevent freezing
    window.speechSynthesis.cancel();

    // 2. Short timeout ensures the cancel event finishes before new speech starts
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(content);
      
      // 3. Explicitly set the target language (e.g., 'hi', 'gu')
      utterance.lang = targetLanguage;

      // 4. Find the best regional voice from the browser's list
      const voices = window.speechSynthesis.getVoices();
      const regionalVoice = voices.find(v => v.lang.startsWith(targetLanguage));
      
      if (regionalVoice) {
        utterance.voice = regionalVoice;
      }

      utterance.rate = 0.85; // Slightly slower for natural flow
      utterance.pitch = 1.0;

      // 5. State Listeners for UI Feedback
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = (e) => {
        console.error("TTS Error:", e);
        setIsSpeaking(false);
      };

      // 6. Trigger Speech
      window.speechSynthesis.speak(utterance);
    }, 100);
  };

  const handleStopAudio = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const handleCopy = () => {
    const content = translationResult?.translatedContent;
    if (content) {
        navigator.clipboard.writeText(content).then(() => alert('Content copied to clipboard'));
    }
  };

  // --- UI Icons ---
  const IconBack = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>;
  const IconTranslate = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8l6 6M11 8l-6 6M2 5h12M7 2h1M22 22l-5-10-5 10M12.9 18h8.2"/></svg>;
  const IconSpeaker = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>;
  const IconStop = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>;
  const IconCopy = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>;

  return (
    <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;800&family=JetBrains+Mono&display=swap');
        :root { --bg-deep: #030712; --primary: #3b82f6; --accent: #22d3ee; --glass: rgba(15, 23, 42, 0.65); }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .app-shell { background-color: var(--bg-deep); color: white; font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh; position: relative; }
        .app-shell::before { content: ''; position: fixed; inset: 0; background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.08), transparent 80%); z-index: 1; pointer-events: none; }
        .grid-layer { position: fixed; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 60px 60px; mask-image: radial-gradient(ellipse at center, black, transparent 90%); }
        main { position: relative; z-index: 10; max-width: 1200px; margin: 0 auto; padding: 40px 20px; }
        .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 50px; }
        .back-btn { background: var(--glass); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 10px 20px; border-radius: 12px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: 0.3s; }
        .title-sec h1 { font-size: 2.5rem; font-weight: 800; }
        .gradient-txt { background: linear-gradient(to right, #fff, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .console-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 30px; }
        .glass-panel { background: var(--glass); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 24px; backdrop-filter: blur(20px); min-height: 450px; display: flex; flex-direction: column; gap: 16px; }
        .panel-header { display: flex; align-items: center; justify-content: space-between; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .tech-tag { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; color: var(--accent); text-transform: uppercase; }
        textarea { background: transparent; border: none; color: white; font-size: 1.1rem; line-height: 1.6; resize: none; width: 100%; flex-grow: 1; outline: none; }
        .output-text { color: #e2e8f0; font-size: 1.4rem; line-height: 1.6; flex-grow: 1; white-space: pre-wrap; font-weight: 600; }
        select { background: #0f172a; border: 1px solid rgba(255,255,255,0.1); color: white; padding: 10px 16px; border-radius: 12px; cursor: pointer; }
        .btn-translate { background: var(--primary); color: white; border: none; padding: 14px 28px; border-radius: 14px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 10px; box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3); }
        .action-icon-btn { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); color: white; width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.3s; }
        .action-icon-btn:hover { background: var(--primary); }
        .stop-btn { background: #ef4444 !important; border-color: #ef4444 !important; }
        .loading-overlay { position: absolute; inset: 0; background: rgba(3, 7, 18, 0.7); display: flex; align-items: center; justify-content: center; border-radius: 24px; z-index: 20; backdrop-filter: blur(4px); }
        .pulse-loader { width: 60px; height: 60px; border-radius: 50%; border: 2px solid var(--primary); animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { transform: scale(0.8); opacity: 0.5; } 70% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.8); opacity: 0.5; } }
        
        .wave-container { display: flex; gap: 3px; height: 15px; align-items: center; }
        .wave-bar { width: 2px; background: var(--accent); animation: wave 1s infinite ease-in-out; }
        @keyframes wave { 0%, 100% { height: 4px; } 50% { height: 15px; } }
      `}</style>

      <div className="grid-layer"></div>

      <main>
        <div className="header">
          <button className="back-btn" onClick={() => navigate('/')}><IconBack /> Command Center</button>
          <div className="title-sec"><h1>LearnBridge AI <span className="gradient-txt">Text Engine</span></h1></div>
        </div>

        <div className="console-grid">
          {/* Input Box */}
          <div className="glass-panel">
            <div className="panel-header"><span className="tech-tag">Neural Input</span></div>
            <textarea 
              placeholder="Enter text to translate..." 
              value={sourceText} 
              onChange={(e) => setSourceText(e.target.value)} 
            />
            <div className="panel-footer">
              <button className="btn-translate" onClick={handleTranslateText} disabled={isLoading || !sourceText.trim()}>
                <IconTranslate /> {isLoading ? 'Processing...' : 'Run Translation'}
              </button>
            </div>
          </div>

          {/* Output Box */}
          <div className="glass-panel">
            {isLoading && <div className="loading-overlay"><div className="pulse-loader"></div></div>}
            <div className="panel-header">
              <span className="tech-tag">Native Mapping</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {isSpeaking && (
                    <div className="wave-container">
                        {[1,2,3,4].map(i => <div key={i} className="wave-bar" style={{ animationDelay: `${i*0.1}s` }} />)}
                    </div>
                )}
                <select value={targetLanguage} onChange={(e) => setTargetLanguage(e.target.value)}>
                  {languageOptions.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
                </select>
              </div>
            </div>
            
            <div className="output-text">
              {translationResult ? (
                <p>{translationResult.translatedContent}</p>
              ) : (
                <p style={{ color: '#475569' }}>Awaiting engine results...</p>
              )}
            </div>

            <div className="panel-footer" style={{ display: 'flex', gap: '12px' }}>
              <button className="action-icon-btn" onClick={handleCopy} title="Copy Content"><IconCopy /></button>
              
              {!isSpeaking ? (
                <button className="action-icon-btn" onClick={handleGenerateAudio} title="Play Neural Voice"><IconSpeaker /></button>
              ) : (
                <button className="action-icon-btn stop-btn" onClick={handleStopAudio} title="Stop Voice"><IconStop /></button>
              )}
              
              <div className="tech-tag" style={{ marginLeft: 'auto', alignSelf: 'center' }}>Neural Mapping v2.4</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TextTranslation;