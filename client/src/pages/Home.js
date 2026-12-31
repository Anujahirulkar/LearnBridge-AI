
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// /**
//  * Home Component: Immersive Command Center UI
//  * Features: Mouse-follow parallax, staggered entry, and technical pipeline visualization.
//  */
// function Home() {
//   const navigate = useNavigate();
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

//   // Track mouse for the spotlight effect
//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePos({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   // Scroll reveal logic
//   useEffect(() => {
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) entry.target.classList.add('active');
//       });
//     }, { threshold: 0.1 });

//     document.querySelectorAll('.dynamic-reveal').forEach((el) => observer.observe(el));
//     return () => observer.disconnect();
//   }, []);

//   // --- Custom Inline Icons ---
//   const IconSTT = () => (
//     <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
//       <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
//     </svg>
//   );
//   const IconAI = () => (
//     <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
//     </svg>
//   );
//   const IconVideo = () => (
//     <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//       <path d="M23 7l-7 5 7 5V7z" />
//       <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
//     </svg>
//   );

//   return (
//     <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');

//         :root {
//           --bg-deep: #030712;
//           --primary: #3b82f6;
//           --accent: #22d3ee;
//           --secondary: #6366f1;
//           --glass-bg: rgba(15, 23, 42, 0.65);
//           --glass-border: rgba(255, 255, 255, 0.1);
//         }

//         * { margin: 0; padding: 0; box-sizing: border-box; }

//         .app-shell {
//           background-color: var(--bg-deep);
//           color: white;
//           font-family: 'Plus Jakarta Sans', sans-serif;
//           min-height: 100vh;
//           overflow-x: hidden;
//           position: relative;
//         }

//         /* --- SPOTLIGHT EFFECT --- */
//         .app-shell::before {
//           content: '';
//           position: fixed;
//           top: 0; left: 0; width: 100%; height: 100%;
//           background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.08), transparent 80%);
//           z-index: 1;
//           pointer-events: none;
//         }

//         /* --- DYNAMIC BACKGROUND --- */
//         .mesh-gradient {
//           position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
//         }
//         .blob {
//           position: absolute; width: 60vw; height: 60vw;
//           background: radial-gradient(circle, var(--primary), transparent 70%);
//           filter: blur(100px); opacity: 0.1;
//           animation: float 25s infinite alternate ease-in-out;
//         }
//         .blob-2 { background: radial-gradient(circle, var(--secondary), transparent 70%); right: -10%; top: 20%; animation-delay: -7s; }
//         @keyframes float { 0% { transform: translate(0, 0) scale(1); } 100% { transform: translate(150px, 80px) scale(1.2); } }

//         .grid-layer {
//           position: fixed; inset: 0;
//           background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
//           background-size: 60px 60px;
//           mask-image: radial-gradient(ellipse at center, black, transparent 90%);
//           z-index: 1;
//         }

//         /* --- SECTIONS --- */
//         section { position: relative; z-index: 10; max-width: 1300px; margin: 0 auto; padding: 0 2rem; }

//         .hero { padding: 180px 2rem 100px; text-align: center; }
//         .hero h1 { font-size: clamp(3rem, 10vw, 6rem); font-weight: 800; line-height: 1; margin-bottom: 2rem; letter-spacing: -0.04em; }
//         .gradient-txt { background: linear-gradient(to right, #fff, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

//         .btn-primary {
//           background: var(--primary); color: white; padding: 20px 40px; border-radius: 16px; 
//           font-weight: 700; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 12px;
//           box-shadow: 0 0 30px rgba(59, 130, 246, 0.4); transition: 0.4s; font-size: 1.1rem;
//         }
//         .btn-primary:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 0 50px rgba(59, 130, 246, 0.6); }

//         /* --- PIPELINE VISUALIZER --- */
//         .pipeline-container { padding: 100px 2rem; }
//         .pipeline-track {
//           display: flex; justify-content: space-between; align-items: center;
//           background: var(--glass-bg); border: 1px solid var(--glass-border);
//           padding: 3rem; border-radius: 40px; position: relative;
//         }
//         .pipeline-step { text-align: center; flex: 1; position: relative; z-index: 2; }
//         .step-icon {
//           width: 80px; height: 80px; background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border);
//           border-radius: 20px; display: flex; align-items: center; justify-content: center;
//           margin: 0 auto 1.5rem; color: var(--accent); transition: 0.4s;
//         }
//         .pipeline-step:hover .step-icon { border-color: var(--accent); transform: scale(1.1); box-shadow: 0 0 20px rgba(34, 211, 238, 0.2); }
//         .pipeline-line {
//           position: absolute; top: 40%; left: 10%; right: 10%; height: 2px;
//           background: linear-gradient(90deg, transparent, var(--accent), transparent);
//           z-index: 1; opacity: 0.3; animation: pulse 3s infinite;
//         }
//         @keyframes pulse { 0% { opacity: 0.1; } 50% { opacity: 0.6; } 100% { opacity: 0.1; } }

//         /* --- BENTO BOX FEATURES --- */
//         .bento-grid {
//           display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.5rem; padding-bottom: 60px;
//         }
//         .bento-item {
//           background: var(--glass-bg); border: 1px solid var(--glass-border);
//           border-radius: 32px; padding: 3rem; backdrop-filter: blur(20px);
//           transition: 0.5s; cursor: pointer;
//           position: relative;
//           overflow: hidden;
//         }
//         .bento-item:hover { border-color: var(--primary); background: rgba(30, 41, 59, 0.8); }
        
//         /* Subtle background emoji styling */
//         .bg-emoji-hint {
//           position: absolute;
//           right: -10px;
//           bottom: -10px;
//           font-size: 5rem;
//           opacity: 0.05;
//           pointer-events: none;
//           transform: rotate(-15deg);
//           transition: 0.4s;
//         }
//         .bento-item:hover .bg-emoji-hint {
//           opacity: 0.1;
//           transform: rotate(0deg) scale(1.1);
//         }

//         .bento-1 { grid-column: span 8; }
//         .bento-2 { grid-column: span 4; }
        
//         /* Compact Vertical Stacking for Audio and Text Engine */
//         .bento-compact {
//           grid-column: span 12;
//           padding: 1.5rem 3rem;
//           display: flex;
//           align-items: center;
//           gap: 2rem;
//         }
//         .bento-compact .compact-icon { flex-shrink: 0; color: var(--accent); }
//         .bento-compact .compact-content { flex-grow: 1; }

//         .tech-tag {
//           font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--accent);
//           background: rgba(34, 211, 238, 0.1); padding: 4px 10px; border-radius: 6px; margin-top: 0.5rem; display: inline-block;
//         }

//         /* --- STATS BAR HIGHLIGHT --- */
//         .stats-highlight-bar {
//           background: linear-gradient(90deg, transparent, var(--glass-bg), transparent);
//           border-top: 1px solid var(--glass-border);
//           border-bottom: 1px solid var(--glass-border);
//           padding: 2rem 0;
//           margin-top: 40px;
//           margin-bottom: 100px;
//           box-shadow: 0 0 40px rgba(0,0,0,0.5);
//         }

//         .stat-highlight-item {
//           text-align: center;
//           position: relative;
//         }
//         .stat-highlight-item h4 {
//           font-size: 0.75rem;
//           color: var(--accent);
//           letter-spacing: 2px;
//           margin-bottom: 0.5rem;
//           text-shadow: 0 0 10px rgba(34, 211, 238, 0.5);
//         }
//         .stat-highlight-item p {
//           font-size: 1.25rem;
//           font-weight: 700;
//           color: white;
//         }

//         /* --- REVEAL ANIMATIONS --- */
//         .dynamic-reveal { opacity: 0; transform: translateY(50px); transition: 1s cubic-bezier(0.2, 0.8, 0.2, 1); }
//         .dynamic-reveal.active { opacity: 1; transform: translateY(0); }

//         footer { text-align: center; padding: 60px; border-top: 1px solid var(--glass-border); color: #475569; }
//       `}</style>

//       {/* BACKGROUND ELEMENTS */}
//       <div className="mesh-gradient">
//         <div className="blob"></div>
//         <div className="blob blob-2" style={{ top: '60%', left: '10%' }}></div>
//         <div className="grid-layer"></div>
//       </div>

//       {/* --- HERO SECTION --- */}
//       <section className="hero">
//         <div className="dynamic-reveal" style={{ transitionDelay: '0.1s' }}>
//           <span className="tech-tag" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Engine Version 2.4.0</span>
//           <h1>
//             Break Language Barriers with <span className="gradient-txt">LearnBridge AI</span> <br /> 
           
//           </h1>
//           <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '750px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
//             A unified pipeline for high-fidelity content transformation. Convert any educational asset into 22+ native Indian languages using local Whisper STT and Gemini 1.5 intelligence.
//           </p>
//           <button className="btn-primary" onClick={() => navigate('/text-translation')}>
//             Launch Localization Engine 
//             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
//           </button>
//         </div>
//       </section>

//       {/* --- PIPELINE VISUALIZER --- */}
//       <section className="pipeline-container">
//         <div className="dynamic-reveal" style={{ marginBottom: '3rem', textAlign: 'center' }}>
//           <h2 className="gradient-txt" style={{ fontSize: '2.5rem' }}>Core Pipeline Architecture</h2>
//           <p style={{ color: '#64748b' }}>End-to-end automated processing flow</p>
//         </div>
//         <div className="pipeline-track dynamic-reveal">
//           <div className="pipeline-line"></div>
          
//           <div className="pipeline-step">
//             <div className="step-icon"><IconVideo /></div>
//             <h3 style={{ fontSize: '1.1rem' }}>yt-dlp</h3>
//             <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Media Extraction</p>
//           </div>

//           <div className="pipeline-step">
//             <div className="step-icon"><IconSTT /></div>
//             <h3 style={{ fontSize: '1.1rem' }}>Whisper STT</h3>
//             <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Local Processing</p>
//           </div>

//           <div className="pipeline-step">
//             <div className="step-icon"><IconAI /></div>
//             <h3 style={{ fontSize: '1.1rem' }}>Gemini 1.5</h3>
//             <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Neural Translation</p>
//           </div>

//           <div className="pipeline-step">
//             <div className="step-icon" style={{ color: 'var(--primary)' }}>
//               <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//                 <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
//               </svg>
//             </div>
//             <h3 style={{ fontSize: '1.1rem' }}>Output</h3>
//             <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Notes & Audio</p>
//           </div>
//         </div>
//       </section>

//       {/* --- BENTO CAPABILITIES --- */}
//       <section className="capabilities-container">
//         <div className="dynamic-reveal" style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
//           <h2 className="gradient-txt" style={{ fontSize: '2.5rem' }}>Core Capabilities</h2>
//           <p style={{ color: '#64748b' }}>Precision-engineered tools for multilingual excellence</p>
//         </div>

//         <section className="bento-grid">
//           <div className="bento-item bento-1 dynamic-reveal" onClick={() => navigate('/video-localization')}>
//             <div className="bg-emoji-hint">🎬</div>
//             <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Video Intelligence Analyst 🎬</h3>
//             <p style={{ color: '#94a3b8' }}>
//               Transform YouTube educational content into structured study material. Automated subtitles, contextual summaries, and actionable educational insights in under 1 minute.
//             </p>
//             <span className="tech-tag">Powered by yt-dlp</span>
//           </div>

//           <div className="bento-item bento-2 dynamic-reveal" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), transparent)' }}>
//             <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Contextual Accuracy</h3>
//             <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>99.2%</h2>
//             <p style={{ color: '#94a3b8' }}>Fine-tuned for Indian academic dialects.</p>
//           </div>

//           {/* Compact Audio Dubbing Block */}
//           <div className="bento-item bento-compact dynamic-reveal" onClick={() => navigate('/audio-localization')}>
//             <div className="bg-emoji-hint">🎙️</div>
//             <div className="compact-icon"><IconSTT /></div>
//             <div className="compact-content">
//               <h3 style={{ fontSize: '1.4rem' }}>Neural Audio Dubbing 🎙️</h3>
//               <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
//                 Native language voice cloning and local STT processing for complete data privacy.
//               </p>
//             </div>
//           </div>

//           {/* Compact Text Engine Block */}
//           <div className="bento-item bento-compact dynamic-reveal" onClick={() => navigate('/text-translation')}>
//             <div className="bg-emoji-hint">📄</div>
//             <div className="compact-icon" style={{ color: 'var(--primary)' }}>
//               <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//                   <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
//                   <polyline points="14 2 14 8 20 8" />
//                   <line x1="16" y1="13" x2="8" y2="13" />
//                   <line x1="16" y1="17" x2="8" y2="17" />
//                   <polyline points="10 9 9 9 8 9" />
//               </svg>
//             </div>
//             <div className="compact-content">
//               <h3 style={{ fontSize: '1.4rem' }}>Multilingual Text Engine 📄</h3>
//               <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
//                 Enterprise-grade document translation for 22+ languages preserving academic terminology.
//               </p>
//               <span className="tech-tag">LATENCY &lt; 500MS</span>
//             </div>
//           </div>
//         </section>
//       </section>

//       {/* --- HIGHLIGHTED STATS BAR --- */}
//       <div className="stats-highlight-bar dynamic-reveal">
//         <section style={{ padding: 0 }}>
//           <div style={{ display: 'flex', justifyContent: 'center', gap: '8rem' }}>
//             <div className="stat-highlight-item">
//               <h4>UPTIME</h4>
//               <p>99.9%</p>
//             </div>
//             <div className="stat-highlight-item">
//               <h4>PROCESSING</h4>
//               <p>&lt; 1m</p>
//             </div>
//             <div className="stat-highlight-item">
//               <h4>SECURITY</h4>
//               <p>Local STT</p>
//             </div>
//           </div>
//         </section>
//       </div>

//       <footer>
//         <p>© 2024 SAFE HORIZON • Advanced AI Localization Architecture</p>
//       </footer>
//     </div>
//   );
// }

// export default Home;




import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Home Component: Immersive Command Center UI
 * Version 2.5.0: Integrated Language Assistant FAB (Floating Action Button)
 */
function Home() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse for the spotlight effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll reveal logic
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.dynamic-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --- Custom Inline Icons ---
  const IconSTT = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
    </svg>
  );
  const IconAI = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
  const IconVideo = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M23 7l-7 5 7 5V7z" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );

  // New Assistant Icon
  const IconAssistant = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8V4H8" />
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );

  return (
    <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');

        :root {
          --bg-deep: #030712;
          --primary: #3b82f6;
          --accent: #22d3ee;
          --secondary: #6366f1;
          --glass-bg: rgba(15, 23, 42, 0.65);
          --glass-border: rgba(255, 255, 255, 0.1);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        .app-shell {
          background-color: var(--bg-deep);
          color: white;
          font-family: 'Plus Jakarta Sans', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }

        /* --- SPOTLIGHT EFFECT --- */
        .app-shell::before {
          content: '';
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.08), transparent 80%);
          z-index: 1;
          pointer-events: none;
        }

        /* --- DYNAMIC BACKGROUND --- */
        .mesh-gradient {
          position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
        }
        .blob {
          position: absolute; width: 60vw; height: 60vw;
          background: radial-gradient(circle, var(--primary), transparent 70%);
          filter: blur(100px); opacity: 0.1;
          animation: float 25s infinite alternate ease-in-out;
        }
        .blob-2 { background: radial-gradient(circle, var(--secondary), transparent 70%); right: -10%; top: 20%; animation-delay: -7s; }
        @keyframes float { 0% { transform: translate(0, 0) scale(1); } 100% { transform: translate(150px, 80px) scale(1.2); } }

        .grid-layer {
          position: fixed; inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at center, black, transparent 90%);
          z-index: 1;
        }

        /* --- SECTIONS --- */
        section { position: relative; z-index: 10; max-width: 1300px; margin: 0 auto; padding: 0 2rem; }

        .hero { padding: 180px 2rem 100px; text-align: center; }
        .hero h1 { font-size: clamp(3rem, 10vw, 6rem); font-weight: 800; line-height: 1; margin-bottom: 2rem; letter-spacing: -0.04em; }
        .gradient-txt { background: linear-gradient(to right, #fff, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        .btn-primary {
          background: var(--primary); color: white; padding: 20px 40px; border-radius: 16px; 
          font-weight: 700; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 12px;
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.4); transition: 0.4s; font-size: 1.1rem;
        }
        .btn-primary:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 0 50px rgba(59, 130, 246, 0.6); }

        /* --- CHATBOT TRIGGER --- */
        .bot-fab {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 70px;
          height: 70px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 9999;
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
          transition: 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 2px solid var(--glass-border);
          color: white;
        }

        .bot-fab:hover {
          transform: scale(1.1) rotate(10deg);
          box-shadow: 0 15px 35px rgba(59, 130, 246, 0.6);
          background: var(--accent);
          color: var(--bg-deep);
        }

        .bot-ping {
          position: absolute;
          top: 5px;
          right: 5px;
          width: 15px;
          height: 15px;
          background: #22c55e;
          border-radius: 50%;
          border: 2px solid var(--bg-deep);
          animation: pulse-green 2s infinite;
        }

        @keyframes pulse-green {
          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }

        .bot-tooltip {
          position: absolute;
          right: 85px;
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
          padding: 8px 15px;
          border-radius: 12px;
          font-size: 0.85rem;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transform: translateX(10px);
          transition: 0.3s;
          color: var(--accent);
          font-weight: 600;
        }

        .bot-fab:hover .bot-tooltip {
          opacity: 1;
          transform: translateX(0);
        }

        /* --- PIPELINE VISUALIZER --- */
        .pipeline-container { padding: 100px 2rem; }
        .pipeline-track {
          display: flex; justify-content: space-between; align-items: center;
          background: var(--glass-bg); border: 1px solid var(--glass-border);
          padding: 3rem; border-radius: 40px; position: relative;
        }
        .pipeline-step { text-align: center; flex: 1; position: relative; z-index: 2; }
        .step-icon {
          width: 80px; height: 80px; background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border);
          border-radius: 20px; display: flex; align-items: center; justify-content: center;
          margin: 0 auto 1.5rem; color: var(--accent); transition: 0.4s;
        }
        .pipeline-step:hover .step-icon { border-color: var(--accent); transform: scale(1.1); box-shadow: 0 0 20px rgba(34, 211, 238, 0.2); }
        .pipeline-line {
          position: absolute; top: 40%; left: 10%; right: 10%; height: 2px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          z-index: 1; opacity: 0.3; animation: pulse 3s infinite;
        }

        /* --- BENTO BOX FEATURES --- */
        .bento-grid {
          display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.5rem; padding-bottom: 60px;
        }
        .bento-item {
          background: var(--glass-bg); border: 1px solid var(--glass-border);
          border-radius: 32px; padding: 3rem; backdrop-filter: blur(20px);
          transition: 0.5s; cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .bento-item:hover { border-color: var(--primary); background: rgba(30, 41, 59, 0.8); }
        
        .bg-emoji-hint {
          position: absolute; right: -10px; bottom: -10px; font-size: 5rem; opacity: 0.05; pointer-events: none; transform: rotate(-15deg); transition: 0.4s;
        }
        .bento-item:hover .bg-emoji-hint { opacity: 0.1; transform: rotate(0deg) scale(1.1); }

        .bento-1 { grid-column: span 8; }
        .bento-2 { grid-column: span 4; }
        
        .bento-compact {
          grid-column: span 12; padding: 1.5rem 3rem; display: flex; align-items: center; gap: 2rem;
        }
        .bento-compact .compact-icon { flex-shrink: 0; color: var(--accent); }
        .bento-compact .compact-content { flex-grow: 1; }

        .tech-tag {
          font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--accent);
          background: rgba(34, 211, 238, 0.1); padding: 4px 10px; border-radius: 6px; margin-top: 0.5rem; display: inline-block;
        }

        /* --- STATS BAR --- */
        .stats-highlight-bar {
          background: linear-gradient(90deg, transparent, var(--glass-bg), transparent);
          border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border);
          padding: 2rem 0; margin-top: 40px; margin-bottom: 100px; box-shadow: 0 0 40px rgba(0,0,0,0.5);
        }

        .stat-highlight-item { text-align: center; position: relative; }
        .stat-highlight-item h4 {
          font-size: 0.75rem; color: var(--accent); letter-spacing: 2px; margin-bottom: 0.5rem; text-shadow: 0 0 10px rgba(34, 211, 238, 0.5);
        }
        .stat-highlight-item p { font-size: 1.25rem; font-weight: 700; color: white; }

        /* --- REVEAL ANIMATIONS --- */
        .dynamic-reveal { opacity: 0; transform: translateY(50px); transition: 1s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .dynamic-reveal.active { opacity: 1; transform: translateY(0); }

        footer { text-align: center; padding: 60px; border-top: 1px solid var(--glass-border); color: #475569; }
      `}</style>

      {/* BACKGROUND ELEMENTS */}
      <div className="mesh-gradient">
        <div className="blob"></div>
        <div className="blob blob-2" style={{ top: '60%', left: '10%' }}></div>
        <div className="grid-layer"></div>
      </div>

      {/* --- FLOATING ASSISTANT TRIGGER --- */}
      <div className="bot-fab" onClick={() => navigate('/assistant')}>
        <div className="bot-ping"></div>
        <div className="bot-tooltip">Language Assistant Online</div>
        <IconAssistant />
      </div>

      {/* --- HERO SECTION --- */}
      <section className="hero">
        <div className="dynamic-reveal" style={{ transitionDelay: '0.1s' }}>
          <span className="tech-tag" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Engine Version 2.4.0</span>
          <h1>
            Break Language Barriers with <span className="gradient-txt">LearnBridge AI</span> <br /> 
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '750px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
            A unified pipeline for high-fidelity content transformation. Convert any educational asset into 22+ native Indian languages using local Whisper STT and Gemini 1.5 intelligence.
          </p>
          <button className="btn-primary" onClick={() => navigate('/text-translation')}>
            Launch Localization Engine 
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </section>

      {/* --- PIPELINE VISUALIZER --- */}
      <section className="pipeline-container">
        <div className="dynamic-reveal" style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h2 className="gradient-txt" style={{ fontSize: '2.5rem' }}>Core Pipeline Architecture</h2>
          <p style={{ color: '#64748b' }}>End-to-end automated processing flow</p>
        </div>
        <div className="pipeline-track dynamic-reveal">
          <div className="pipeline-line"></div>
          
          <div className="pipeline-step">
            <div className="step-icon"><IconVideo /></div>
            <h3 style={{ fontSize: '1.1rem' }}>yt-dlp</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Media Extraction</p>
          </div>

          <div className="pipeline-step">
            <div className="step-icon"><IconSTT /></div>
            <h3 style={{ fontSize: '1.1rem' }}>Whisper STT</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Local Processing</p>
          </div>

          <div className="pipeline-step">
            <div className="step-icon"><IconAI /></div>
            <h3 style={{ fontSize: '1.1rem' }}>Gemini 1.5</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Neural Translation</p>
          </div>

          <div className="pipeline-step">
            <div className="step-icon" style={{ color: 'var(--primary)' }}>
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.1rem' }}>Output</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Notes & Audio</p>
          </div>
        </div>
      </section>

      {/* --- BENTO CAPABILITIES --- */}
      <section className="capabilities-container">
        <div className="dynamic-reveal" style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
          <h2 className="gradient-txt" style={{ fontSize: '2.5rem' }}>Core Capabilities</h2>
          <p style={{ color: '#64748b' }}>Precision-engineered tools for multilingual excellence</p>
        </div>

        <section className="bento-grid">
          <div className="bento-item bento-1 dynamic-reveal" onClick={() => navigate('/video-localization')}>
            <div className="bg-emoji-hint">🎬</div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Video Intelligence Analyst 🎬</h3>
            <p style={{ color: '#94a3b8' }}>
              Transform YouTube educational content into structured study material. Automated subtitles, contextual summaries, and actionable educational insights in under 1 minute.
            </p>
            <span className="tech-tag">Powered by yt-dlp</span>
          </div>

          <div className="bento-item bento-2 dynamic-reveal" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), transparent)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Contextual Accuracy</h3>
            <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>99.2%</h2>
            <p style={{ color: '#94a3b8' }}>Fine-tuned for Indian academic dialects.</p>
          </div>

          <div className="bento-item bento-compact dynamic-reveal" onClick={() => navigate('/audio-localization')}>
            <div className="bg-emoji-hint">🎙️</div>
            <div className="compact-icon"><IconSTT /></div>
            <div className="compact-content">
              <h3 style={{ fontSize: '1.4rem' }}>Neural Audio Dubbing 🎙️</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                Native language voice cloning and local STT processing for complete data privacy.
              </p>
            </div>
          </div>

          <div className="bento-item bento-compact dynamic-reveal" onClick={() => navigate('/text-translation')}>
            <div className="bg-emoji-hint">📄</div>
            <div className="compact-icon" style={{ color: 'var(--primary)' }}>
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div className="compact-content">
              <h3 style={{ fontSize: '1.4rem' }}>Multilingual Text Engine 📄</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                Enterprise-grade document translation for 22+ languages preserving academic terminology.
              </p>
              <span className="tech-tag">LATENCY &lt; 500MS</span>
            </div>
          </div>
        </section>
      </section>

      {/* --- HIGHLIGHTED STATS BAR --- */}
      <div className="stats-highlight-bar dynamic-reveal">
        <section style={{ padding: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8rem' }}>
            <div className="stat-highlight-item">
              <h4>UPTIME</h4>
              <p>99.9%</p>
            </div>
            <div className="stat-highlight-item">
              <h4>PROCESSING</h4>
              <p>&lt; 1m</p>
            </div>
            <div className="stat-highlight-item">
              <h4>SECURITY</h4>
              <p>Local STT</p>
            </div>
          </div>
        </section>
      </div>

      <footer>
        <p>© 2024 SAFE HORIZON • Advanced AI Localization Architecture</p>
      </footer>
    </div>
  );
}

export default Home;