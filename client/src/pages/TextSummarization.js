// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const TextSummarization = () => {
//     const [text, setText] = useState('');
//     const [summary, setSummary] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [detailLevel, setDetailLevel] = useState('short');
//     const [stats, setStats] = useState({ words: 0, chars: 0 });

//     // Update statistics whenever text changes
//     useEffect(() => {
//         const words = text.trim() ? text.trim().split(/\s+/).length : 0;
//         setStats({ words, chars: text.length });
//     }, [text]);

//     const handleSummarize = async () => {
//         if (!text || text.length < 20) {
//             return alert("Please enter a longer text (at least 20 characters) for a meaningful summary.");
//         }
//         setLoading(true);
//         setSummary(''); // Clear previous summary
//         try {
//             const response = await axios.post('http://localhost:5000/api/summarize', {
//                 text,
//                 detailLevel
//             });
//             setSummary(response.data.summary);
//         } catch (error) {
//             console.error(error);
//             alert("Summarization failed. Please ensure the server is active.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const copyToClipboard = () => {
//         navigator.clipboard.writeText(summary);
//         alert("Summary copied to clipboard!");
//     };

//     return (
//         <div className="summarizer-page" style={styles.pageContainer}>
//             <div style={styles.glassCard}>
//                 <header style={styles.header}>
//                     <h1 style={styles.title}>AI Text Summarizer</h1>
//                     <p style={styles.subtitle}>Transform long documents into concise, actionable insights instantly.</p>
//                 </header>

//                 <div style={styles.inputSection}>
//                     <div style={styles.labelRow}>
//                         <span style={styles.label}>Source Content</span>
//                         <span style={styles.counters}>
//                             {stats.words} Words | {stats.chars} Characters
//                         </span>
//                     </div>
//                     <textarea 
//                         style={styles.textarea}
//                         placeholder="Paste your document or long paragraph here..."
//                         value={text}
//                         onChange={(e) => setText(e.target.value)}
//                     />
//                 </div>

//                 <div style={styles.controlsRow}>
//                     <div style={styles.selectGroup}>
//                         <label style={styles.innerLabel}>Summary Depth</label>
//                         <select 
//                             value={detailLevel} 
//                             onChange={(e) => setDetailLevel(e.target.value)} 
//                             style={styles.select}
//                         >
//                             <option value="short">Quick Overview (2 Sentences)</option>
//                             <option value="bullets">Key Highlights (Bullet Points)</option>
//                             <option value="detailed">In-depth Analysis (Detailed)</option>
//                         </select>
//                     </div>

//                     <button 
//                         onClick={handleSummarize}
//                         disabled={loading}
//                         style={{
//                             ...styles.mainButton,
//                             backgroundColor: loading ? '#94a3b8' : '#10b981',
//                             cursor: loading ? 'not-allowed' : 'pointer'
//                         }}
//                     >
//                         {loading ? (
//                             <span className="loader-text">Analyzing Content...</span>
//                         ) : (
//                             "Generate Summary"
//                         )}
//                     </button>
//                 </div>

//                 {summary && (
//                     <div className="result-area" style={styles.resultContainer}>
//                         <div style={styles.resultHeader}>
//                             <h3 style={styles.resultTitle}>Summarized Result</h3>
//                             <button onClick={copyToClipboard} style={styles.copyBtn}>
//                                 📋 Copy text
//                             </button>
//                         </div>
//                         <div style={styles.resultContent}>
//                             {summary}
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// // Advanced Styling Object (CSS-in-JS)
// const styles = {
//     pageContainer: {
//         padding: '60px 20px',
//         minHeight: '100vh',
//         background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
//         fontFamily: "'Inter', sans-serif"
//     },
//     glassCard: {
//         maxWidth: '900px',
//         margin: '0 auto',
//         background: '#ffffff',
//         padding: '40px',
//         borderRadius: '20px',
//         boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
//         border: '1px solid #e2e8f0'
//     },
//     header: {
//         textAlign: 'center',
//         marginBottom: '40px'
//     },
//     title: {
//         fontSize: '32px',
//         fontWeight: '800',
//         color: '#1e293b',
//         marginBottom: '10px',
//         letterSpacing: '-0.5px'
//     },
//     subtitle: {
//         color: '#64748b',
//         fontSize: '16px'
//     },
//     inputSection: {
//         marginBottom: '25px'
//     },
//     labelRow: {
//         display: 'flex',
//         justifyContent: 'space-between',
//         marginBottom: '8px',
//         alignItems: 'center'
//     },
//     label: {
//         fontWeight: '600',
//         color: '#475569',
//         fontSize: '14px',
//         textTransform: 'uppercase'
//     },
//     counters: {
//         fontSize: '12px',
//         color: '#94a3b8',
//         background: '#f1f5f9',
//         padding: '4px 10px',
//         borderRadius: '12px'
//     },
//     textarea: {
//         width: '100%',
//         height: '220px',
//         padding: '20px',
//         borderRadius: '12px',
//         border: '1px solid #cbd5e1',
//         fontSize: '16px',
//         lineHeight: '1.6',
//         color: '#334155',
//         outline: 'none',
//         transition: 'border-color 0.2s',
//         resize: 'none'
//     },
//     controlsRow: {
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'flex-end',
//         gap: '20px',
//         marginBottom: '40px'
//     },
//     selectGroup: {
//         flex: 1,
//         display: 'flex',
//         flexDirection: 'column',
//         gap: '8px'
//     },
//     innerLabel: {
//         fontSize: '13px',
//         fontWeight: '600',
//         color: '#64748b'
//     },
//     select: {
//         padding: '12px',
//         borderRadius: '8px',
//         border: '1px solid #cbd5e1',
//         backgroundColor: '#fff',
//         fontSize: '15px',
//         color: '#334155',
//         cursor: 'pointer'
//     },
//     mainButton: {
//         padding: '14px 40px',
//         color: 'white',
//         border: 'none',
//         borderRadius: '10px',
//         fontSize: '16px',
//         fontWeight: '700',
//         transition: 'all 0.3s ease',
//         boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.2)'
//     },
//     resultContainer: {
//         marginTop: '20px',
//         padding: '30px',
//         backgroundColor: '#f0fdf4',
//         borderRadius: '16px',
//         border: '1px solid #bbf7d0',
//         animation: 'fadeIn 0.5s ease-out'
//     },
//     resultHeader: {
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: '15px'
//     },
//     resultTitle: {
//         margin: 0,
//         fontSize: '18px',
//         color: '#166534',
//         fontWeight: '700'
//     },
//     copyBtn: {
//         background: '#fff',
//         border: '1px solid #dcfce7',
//         padding: '6px 12px',
//         borderRadius: '6px',
//         fontSize: '13px',
//         cursor: 'pointer',
//         color: '#15803d',
//         fontWeight: '600'
//     },
//     resultContent: {
//         lineHeight: '1.8',
//         whiteSpace: 'pre-wrap',
//         color: '#14532d',
//         fontSize: '16px'
//     }
// };

// export default TextSummarization;











import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TextSummarization = () => {
    const [text, setText] = useState('');
    const [summary, setSummary] = useState('');
    const [displaySummary, setDisplaySummary] = useState(''); // For typewriter effect
    const [loading, setLoading] = useState(false);
    const [detailLevel, setDetailLevel] = useState('short');
    const [stats, setStats] = useState({ words: 0, chars: 0 });

    // Update word and character counts
    useEffect(() => {
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        setStats({ words, chars: text.length });
    }, [text]);

    // Typewriter Effect Logic
    useEffect(() => {
        if (summary) {
            let i = 0;
            setDisplaySummary(''); 
            const interval = setInterval(() => {
                setDisplaySummary((prev) => prev + summary.charAt(i));
                i++;
                if (i >= summary.length) clearInterval(interval);
            }, 10); // Speed of typing (ms)
            return () => clearInterval(interval);
        }
    }, [summary]);

    const handleSummarize = async () => {
        if (!text || text.length < 20) return alert("System requires more data for processing.");
        setLoading(true);
        setSummary('');
        setDisplaySummary('');
        try {
            const response = await axios.post('http://localhost:5000/api/summarize', { text, detailLevel });
            setSummary(response.data.summary);
        } catch (error) {
            alert("Engine pipeline interrupted. Verify local server status.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.pageWrapper}>
            {/* Background Grid & Scanline */}
            <div style={styles.gridOverlay}></div>
            <div style={styles.scanline}></div>

            <div style={styles.contentContainer}>
                <header style={styles.header}>
                    <div style={styles.topStatusRow}>
                        <div style={styles.versionBadge}>ENGINE VERSION 2.4.0</div>
                        <div style={styles.healthMonitor}>
                            <span style={styles.pulseDot}></span> SYSTEM STATUS: OPTIMAL
                        </div>
                    </div>
                    <h1 style={styles.heroTitle}>
                        Content <span style={styles.blueGlowText}>Distillation</span>
                    </h1>
                </header>

                <div style={styles.glassPanel}>
                    <div style={styles.panelHeader}>
                        <span style={styles.panelLabel}>DATA INPUT STREAM</span>
                        <div style={styles.statsContainer}>
                            <span style={styles.statItem}>{stats.words} WDS</span>
                            <span style={styles.statDivider}>|</span>
                            <span style={styles.statItem}>{stats.chars} CHR</span>
                        </div>
                    </div>
                    
                    <textarea 
                        style={styles.engineTextarea}
                        placeholder="Input raw data for intelligence extraction..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />

                    <div style={styles.controlsRow}>
                        <div style={styles.selectGroup}>
                            <label style={styles.selectLabel}>EXTRACTION PROTOCOL</label>
                            <select 
                                value={detailLevel} 
                                onChange={(e) => setDetailLevel(e.target.value)} 
                                style={styles.engineSelect}
                            >
                                <option value="short">Short Overview (Condensed Summary)</option>
                                <option value="bullets">Key Highlights (Strategic Bullet Points)</option>
                                <option value="detailed">In-depth Analysis (Comprehensive Breakdown)</option>
                            </select>
                        </div>

                        <button 
                            onClick={handleSummarize}
                            disabled={loading}
                            style={loading ? styles.btnLoading : styles.engineBtn}
                        >
                            {loading ? (
                                <div style={styles.loaderGroup}>
                                    <div className="pulse-ring"></div>
                                    <span>ANALYZING...</span>
                                </div>
                            ) : "LAUNCH SUMMARIZER →"}
                        </button>
                    </div>
                </div>

                {displaySummary && (
                    <div className="fade-in-slide" style={styles.resultPanel}>
                        <div style={styles.resultHeader}>
                            <div style={styles.resultTitleGroup}>
                                <div style={styles.outputLed}></div>
                                <h3 style={styles.resultTitle}>TRANSFORMED INTELLIGENCE</h3>
                            </div>
                            <button 
                                onClick={() => {navigator.clipboard.writeText(summary); alert('Data Buffered');}} 
                                style={styles.copyButton}
                            >
                                BUFFER OUTPUT
                            </button>
                        </div>
                        <div style={styles.resultBody}>{displaySummary}</div>
                    </div>
                )}
            </div>

            {/* In-page Animations Style Tag */}
            <style>{`
                @keyframes pulse {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
                }
                .pulse-ring {
                    width: 10px; height: 10px; border-radius: 50%; background: #3b82f6;
                    margin-right: 10px; animation: pulse 1.5s infinite;
                }
                .fade-in-slide {
                    animation: fadeInSlide 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes fadeInSlide {
                    from { opacity: 0; transform: translateY(20px); filter: blur(10px); }
                    to { opacity: 1; transform: translateY(0); filter: blur(0); }
                }
                @keyframes scan {
                    from { transform: translateY(-100vh); }
                    to { transform: translateY(100vh); }
                }
            `}</style>
        </div>
    );
};

const styles = {
    pageWrapper: {
        minHeight: '100vh',
        backgroundColor: '#020617', 
        color: '#f8fafc',
        display: 'flex',
        justifyContent: 'center',
        padding: '80px 20px',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden'
    },
    gridOverlay: {
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        pointerEvents: 'none'
    },
    scanline: {
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: 'rgba(59, 130, 246, 0.1)',
        boxShadow: '0 0 10px #3b82f6',
        animation: 'scan 8s linear infinite',
        zIndex: 1
    },
    contentContainer: { width: '100%', maxWidth: '900px', zIndex: 2 },
    header: { textAlign: 'center', marginBottom: '60px' },
    topStatusRow: { display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '25px', alignItems: 'center' },
    versionBadge: {
        padding: '5px 12px', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.1)',
        color: '#10b981', fontSize: '11px', fontWeight: 'bold', border: '1px solid rgba(16, 185, 129, 0.2)'
    },
    healthMonitor: { fontSize: '11px', color: '#94a3b8', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' },
    pulseDot: { width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 8px #10b981' },
    heroTitle: { fontSize: '56px', fontWeight: '900', letterSpacing: '-2px' },
    blueGlowText: { color: '#3b82f6', textShadow: '0 0 25px rgba(59, 130, 246, 0.5)' },
    glassPanel: {
        backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '16px', padding: '40px',
        boxShadow: '0 0 40px rgba(0,0,0,0.4)'
    },
    panelLabel: { fontSize: '11px', fontWeight: '800', color: '#3b82f6', letterSpacing: '2px' },
    statsContainer: { display: 'flex', gap: '10px', color: '#475569', fontSize: '11px', fontWeight: 'bold' },
    engineTextarea: {
        width: '100%', height: '180px', backgroundColor: '#020617', color: '#cbd5e1',
        border: '1px solid #1e293b', borderRadius: '8px', padding: '20px',
        fontSize: '15px', lineHeight: '1.7', outline: 'none', resize: 'none', marginTop: '15px'
    },
    controlsRow: { display: 'flex', gap: '25px', marginTop: '30px', alignItems: 'flex-end' },
    selectGroup: { flex: 1 },
    selectLabel: { fontSize: '10px', color: '#64748b', marginBottom: '8px', fontWeight: '900', letterSpacing: '1px' },
    engineSelect: {
        width: '100%', padding: '14px', backgroundColor: '#0f172a', color: '#fff',
        border: '1px solid #334155', borderRadius: '8px', cursor: 'pointer', appearance: 'none'
    },
    engineBtn: {
        padding: '16px 40px', backgroundColor: '#3b82f6', color: '#fff',
        border: 'none', borderRadius: '8px', fontWeight: '900', cursor: 'pointer',
        boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)', transition: '0.3s transform'
    },
    loaderGroup: { display: 'flex', alignItems: 'center' },
    resultPanel: {
        marginTop: '30px', backgroundColor: 'rgba(30, 41, 59, 0.5)',
        border: '1px solid #1e293b', borderRadius: '12px', padding: '30px'
    },
    outputLed: { width: '8px', height: '8px', backgroundColor: '#3b82f6', borderRadius: '2px', boxShadow: '0 0 8px #3b82f6' },
    resultTitleGroup: { display: 'flex', alignItems: 'center', gap: '12px' },
    resultTitle: { fontSize: '12px', color: '#94a3b8', margin: 0, letterSpacing: '1px' },
    copyButton: { background: 'none', border: '1px solid #334155', color: '#64748b', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' },
    resultBody: { 
        fontSize: '18px', 
        lineHeight: '1.8', 
        color: '#f1f5f9', 
        marginTop: '20px',
        whiteSpace: 'pre-wrap', // Forces the bullet points to appear one below the other
        textAlign: 'left'
    }
};

export default TextSummarization;