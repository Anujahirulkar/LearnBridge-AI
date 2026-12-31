// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { useNavigate } from 'react-router-dom';

// // // /**
// // //  * LanguageAssistant Component: AI-Powered Linguistic Companion
// // //  * Fixed: CSS variable syntax in JSX style objects.
// // //  */
// // // function LanguageAssistant() {
// // //   const navigate = useNavigate();
// // //   const [input, setInput] = useState('');
// // //   const [messages, setMessages] = useState([
// // //     { role: 'model', text: "Hello! I am your LearnBridge AI Language Assistant. How can I help you with synonyms, antonyms, or grammar today?" }
// // //   ]);
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
// // //   const chatEndRef = useRef(null);

// // //   // Auto-scroll to bottom of chat
// // //   useEffect(() => {
// // //     chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
// // //   }, [messages]);

// // //   // Mouse tracking for spotlight effect
// // //   useEffect(() => {
// // //     const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
// // //     window.addEventListener('mousemove', handleMouseMove);
// // //     return () => window.removeEventListener('mousemove', handleMouseMove);
// // //   }, []);

// // //   const handleSendMessage = async (e) => {
// // //     e.preventDefault();
// // //     if (!input.trim() || isLoading) return;

// // //     const userMessage = { role: 'user', text: input };
// // //     setMessages((prev) => [...prev, userMessage]);
// // //     setInput('');
// // //     setIsLoading(true);

// // //     try {
// // //       const history = messages.map(m => ({
// // //         role: m.role,
// // //         parts: [{ text: m.text }]
// // //       }));

// // //       const response = await fetch('http://localhost:5000/api/chat/language-assistant', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({ message: input, history: history }),
// // //       });

// // //       if (!response.ok) throw new Error('Assistant offline');

// // //       const data = await response.json();
// // //       setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
// // //     } catch (error) {
// // //       console.error('Chat Error:', error);
// // //       setMessages((prev) => [...prev, { role: 'model', text: "I'm having trouble connecting to my neural core. Please check if the server is running." }]);
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   const IconBack = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>;
// // //   const IconSend = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;

// // //   return (
// // //     <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
// // //       <style>{`
// // //         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');
// // //         :root {
// // //           --bg-deep: #030712;
// // //           --primary: #3b82f6;
// // //           --accent: #22d3ee;
// // //           --glass-bg: rgba(15, 23, 42, 0.65);
// // //           --glass-border: rgba(255, 255, 255, 0.1);
// // //         }
// // //         * { margin: 0; padding: 0; box-sizing: border-box; }
// // //         .app-shell { background-color: var(--bg-deep); color: white; font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh; position: relative; overflow: hidden; }
// // //         .app-shell::before { content: ''; position: fixed; inset: 0; background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.08), transparent 80%); z-index: 1; pointer-events: none; }
// // //         .grid-layer { position: fixed; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 60px 60px; mask-image: radial-gradient(ellipse at center, black, transparent 90%); }
// // //         main { position: relative; z-index: 10; max-width: 900px; margin: 0 auto; padding: 40px 20px; height: 100vh; display: flex; flex-direction: column; }
// // //         .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 30px; }
// // //         .back-btn { background: var(--glass-bg); border: 1px solid var(--glass-border); color: white; padding: 10px 20px; border-radius: 12px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: 0.3s; }
// // //         .back-btn:hover { background: rgba(255,255,255,0.05); transform: translateX(-5px); }
// // //         .chat-container { flex-grow: 1; background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 24px; backdrop-filter: blur(20px); display: flex; flex-direction: column; overflow: hidden; }
// // //         .messages-area { flex-grow: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
// // //         .message { max-width: 80%; padding: 12px 18px; border-radius: 16px; font-size: 1rem; line-height: 1.5; }
// // //         .message.user { align-self: flex-end; background: var(--primary); color: white; border-bottom-right-radius: 4px; }
// // //         .message.model { align-self: flex-start; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); border-bottom-left-radius: 4px; }
// // //         .input-area { padding: 20px; background: rgba(0,0,0,0.2); border-top: 1px solid var(--glass-border); display: flex; gap: 12px; }
// // //         input { flex-grow: 1; background: transparent; border: 1px solid var(--glass-border); border-radius: 12px; padding: 12px 16px; color: white; outline: none; }
// // //         input:focus { border-color: var(--primary); }
// // //         .send-btn { background: var(--primary); border: none; color: white; width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.3s; }
// // //         .send-btn:hover { transform: scale(1.05); box-shadow: 0 0 15px rgba(59, 130, 246, 0.4); }
// // //         .send-btn:disabled { opacity: 0.5; cursor: not-allowed; }
// // //         .typing-indicator { font-size: 0.8rem; color: var(--accent); margin-bottom: 8px; font-family: 'JetBrains Mono', monospace; }
// // //       `}</style>

// // //       <div className="grid-layer"></div>

// // //       <main>
// // //         <div className="header">
// // //           <button className="back-btn" onClick={() => navigate('/')}><IconBack /> Home</button>
// // //           <div style={{textAlign: 'right'}}>
// // //             <h1 style={{fontSize: '1.5rem', fontWeight: 800}}>Language <span style={{color: 'var(--primary)'}}>Assistant</span></h1>
// // //             <span style={{fontSize: '0.7rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1.5px'}}>Gemini 1.5 Flash Core</span>
// // //           </div>
// // //         </div>

// // //         <div className="chat-container">
// // //           <div className="messages-area">
// // //             {messages.map((msg, idx) => (
// // //               <div key={idx} className={`message ${msg.role}`}>
// // //                 {msg.text}
// // //               </div>
// // //             ))}
// // //             {isLoading && <div className="typing-indicator">Assistant is thinking...</div>}
// // //             <div ref={chatEndRef} />
// // //           </div>

// // //           <form className="input-area" onSubmit={handleSendMessage}>
// // //             <input 
// // //               type="text" 
// // //               placeholder="Ask about synonyms, antonyms, or grammar..." 
// // //               value={input}
// // //               onChange={(e) => setInput(e.target.value)}
// // //               disabled={isLoading}
// // //             />
// // //             <button type="submit" className="send-btn" disabled={!input.trim() || isLoading}>
// // //               <IconSend />
// // //             </button>
// // //           </form>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // }

// // // export default LanguageAssistant;


// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { useNavigate } from 'react-router-dom';

// // // function LanguageAssistant() {
// // //   const navigate = useNavigate();
// // //   const [input, setInput] = useState('');
// // //   const [messages, setMessages] = useState([
// // //     { role: 'model', text: "Hello! I am your LearnBridge AI Language Assistant. How can I help you today?" }
// // //   ]);
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [isSpeaking, setIsSpeaking] = useState(false);
// // //   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
// // //   const chatEndRef = useRef(null);

// // //   useEffect(() => {
// // //     chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
// // //   }, [messages]);

// // //   useEffect(() => {
// // //     const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
// // //     window.addEventListener('mousemove', handleMouseMove);
// // //     return () => window.removeEventListener('mousemove', handleMouseMove);
// // //   }, []);

// // //   const handleSendMessage = async (e) => {
// // //     e.preventDefault();
// // //     if (!input.trim() || isLoading) return;

// // //     const userMessage = { role: 'user', text: input };
// // //     setMessages((prev) => [...prev, userMessage]);
// // //     setInput('');
// // //     setIsLoading(true);

// // //     try {
// // //       const history = messages.map(m => ({
// // //         role: m.role,
// // //         parts: [{ text: m.text }]
// // //       }));

// // //       const response = await fetch('http://localhost:5000/api/chat/language-assistant', {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({ message: input, history }),
// // //       });

// // //       const data = await response.json();
// // //       if (data.error) throw new Error(data.error);
// // //       setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
// // //     } catch (error) {
// // //       setMessages((prev) => [...prev, { role: 'model', text: "Neural core connection failed. Ensure server is running on port 5000." }]);
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   const speak = (text) => {
// // //     window.speechSynthesis.cancel();
// // //     const utterance = new SpeechSynthesisUtterance(text);
// // //     utterance.onstart = () => setIsSpeaking(true);
// // //     utterance.onend = () => setIsSpeaking(false);
// // //     window.speechSynthesis.speak(utterance);
// // //   };

// // //   const IconBack = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>;
// // //   const IconSpeaker = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>;

// // //   return (
// // //     <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
// // //       <style>{`
// // //         :root { --bg: #030712; --primary: #3b82f6; --accent: #22d3ee; --glass: rgba(15, 23, 42, 0.65); }
// // //         .app-shell { background: var(--bg); min-height: 100vh; color: white; font-family: sans-serif; position: relative; }
// // //         .app-shell::before { content: ''; position: fixed; inset: 0; background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.08), transparent 80%); }
// // //         main { position: relative; z-index: 10; max-width: 800px; margin: 0 auto; padding: 40px 20px; height: 100vh; display: flex; flex-direction: column; }
// // //         .chat-container { flex-grow: 1; background: var(--glass); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; display: flex; flex-direction: column; overflow: hidden; backdrop-filter: blur(20px); }
// // //         .messages-area { flex-grow: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 15px; }
// // //         .message { max-width: 80%; padding: 12px 16px; border-radius: 15px; line-height: 1.5; position: relative; }
// // //         .message.user { align-self: flex-end; background: var(--primary); }
// // //         .message.model { align-self: flex-start; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); padding-bottom: 30px; }
// // //         .speak-btn { position: absolute; bottom: 5px; right: 10px; background: none; border: none; color: var(--accent); cursor: pointer; font-size: 0.7rem; display: flex; align-items: center; gap: 4px; }
// // //         .input-area { padding: 20px; display: flex; gap: 10px; border-top: 1px solid rgba(255,255,255,0.1); }
// // //         input { flex-grow: 1; background: transparent; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 10px; color: white; outline: none; }
// // //         .send-btn { background: var(--primary); border: none; padding: 0 20px; border-radius: 10px; color: white; cursor: pointer; }
// // //       `}</style>

// // //       <main>
// // //         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
// // //           <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><IconBack /> Home</button>
// // //           <h1 style={{ fontSize: '1.2rem' }}>Language <span style={{ color: 'var(--primary)' }}>Assistant</span></h1>
// // //         </div>

// // //         <div className="chat-container">
// // //           <div className="messages-area">
// // //             {messages.map((msg, i) => (
// // //               <div key={i} className={`message ${msg.role}`}>
// // //                 {msg.text}
// // //                 {msg.role === 'model' && (
// // //                   <button className="speak-btn" onClick={() => isSpeaking ? window.speechSynthesis.cancel() : speak(msg.text)}>
// // //                     <IconSpeaker /> {isSpeaking ? 'Stop' : 'Listen'}
// // //                   </button>
// // //                 )}
// // //               </div>
// // //             ))}
// // //             <div ref={chatEndRef} />
// // //           </div>
// // //           <form className="input-area" onSubmit={handleSendMessage}>
// // //             <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about grammar..." />
// // //             <button className="send-btn" type="submit">Send</button>
// // //           </form>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // }

// // // export default LanguageAssistant;























// // import React, { useState, useEffect } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import ChatBot from 'react-chatbotify';

// // function LanguageAssistant() {
// //   const navigate = useNavigate();
// //   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

// //   // Mouse tracking for the LearnBridge AI background effect
// //   useEffect(() => {
// //     const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
// //     window.addEventListener('mousemove', handleMouseMove);
// //     return () => window.removeEventListener('mousemove', handleMouseMove);
// //   }, []);

// //   /**
// //    * CHATBOT FLOW LOGIC
// //    * This replaces your manual fetch() calls. 
// //    * You can define specific responses or a general "catch-all" 
// //    * to handle grammar questions locally.
// //    */
// //   const flow = {
// //     start: {
// //       message: "Hello! I am your LearnBridge AI Language Assistant. How can I help you with your grammar or translations today?",
// //       path: "loop"
// //     },
// //     loop: {
// //       message: (params) => {
// //         const input = params.userInput.toLowerCase();
        
// //         // Simple Local Logic Example
// //         if (input.includes("grammar")) {
// //           return "I can certainly help with grammar! Please provide the sentence you'd like me to analyze.";
// //         }
// //         if (input.includes("hello") || input.includes("hi")) {
// //           return "Greetings! Ready to dive into some language learning?";
// //         }
        
// //         return `I've noted your input regarding "${params.userInput}". While I'm in local mode, I recommend checking our 'Text Translation' module for complex mapping!`;
// //       },
// //       path: "loop"
// //     }
// //   };

// //   // LearnBridge AI Brand Theming
// //   const settings = {
// //     general: {
// //       primaryColor: "#3b82f6",
// //       secondaryColor: "#22d3ee",
// //       fontFamily: "Plus Jakarta Sans, sans-serif",
// //       showFooter: false,
// //     },
// //     header: {
// //       title: "LearnBridge AI Assistant",
// //       showAvatar: true,
// //     },
// //     chatHistory: {
// //       storageKey: "LearnBridge AI_chat_history"
// //     },
// //     botBubble: {
// //         simulatedTyping: true,
// //         showCheckmark: true
// //     }
// //   };

// //   const styles = {
// //     botBubbleStyle: {
// //         backgroundColor: "rgba(15, 23, 42, 0.8)",
// //         color: "white",
// //         border: "1px solid rgba(59, 130, 246, 0.3)",
// //         backdropFilter: "blur(10px)"
// //     },
// //     userBubbleStyle: {
// //         backgroundColor: "#3b82f6",
// //         color: "white"
// //     },
// //     chatWindowStyle: {
// //         backgroundColor: "transparent",
// //         height: "600px",
// //         width: "100%",
// //         maxWidth: "800px"
// //     }
// //   };

// //   const IconBack = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>;

// //   return (
// //     <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
// //       <style>{`
// //         :root { --bg: #030712; --primary: #3b82f6; --accent: #22d3ee; }
// //         .app-shell { 
// //             background: var(--bg); 
// //             min-height: 100vh; 
// //             color: white; 
// //             position: relative; 
// //             display: flex; 
// //             flex-direction: column;
// //             align-items: center;
// //         }
// //         .app-shell::before { 
// //             content: ''; 
// //             position: fixed; 
// //             inset: 0; 
// //             background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.1), transparent 80%); 
// //             z-index: 1;
// //         }
// //         main { 
// //             position: relative; 
// //             z-index: 10; 
// //             width: 100%; 
// //             max-width: 900px; 
// //             padding: 40px 20px; 
// //             display: flex; 
// //             flex-direction: column; 
// //             height: 90vh;
// //         }
// //         .back-nav {
// //             margin-bottom: 20px;
// //             background: none;
// //             border: none;
// //             color: white;
// //             cursor: pointer;
// //             display: flex;
// //             align-items: center;
// //             gap: 10px;
// //             font-weight: 600;
// //             transition: 0.3s;
// //         }
// //         .back-nav:hover { color: var(--primary); transform: translateX(-5px); }
        
// //         /* Library Override for Glassmorphism */
// //         .rcb-chat-window {
// //             background: rgba(15, 23, 42, 0.6) !important;
// //             border: 1px solid rgba(255, 255, 255, 0.1) !important;
// //             backdrop-filter: blur(20px) !important;
// //             border-radius: 24px !important;
// //         }
// //       `}</style>

// //       <main>
// //         <button className="back-nav" onClick={() => navigate('/')}>
// //           <IconBack /> Back to Engine Home
// //         </button>

// //         <header style={{ marginBottom: '30px', textAlign: 'center' }}>
// //             <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>
// //                 Neural <span style={{ color: 'var(--primary)' }}>Assistant</span>
// //             </h1>
// //             <p style={{ color: '#64748b', marginTop: '10px' }}>
// //                 LearnBridge AI Language Intelligence v2.4.0
// //             </p>
// //         </header>

// //         {/* The ChatBotify Component */}
// //         <ChatBot 
// //             flow={flow} 
// //             settings={settings} 
// //             styles={styles}
// //         />
// //       </main>
// //     </div>
// //   );
// // }

// // export default LanguageAssistant;





































// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ChatBot from 'react-chatbotify';

// function LanguageAssistant() {
//   const navigate = useNavigate();
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   /**
//    * Helper to download the chat history
//    */
//   const exportChatHistory = () => {
//     const history = JSON.parse(localStorage.getItem("LearnBridge AI_chat_history") || "[]");
//     if (history.length === 0) return alert("No active neural logs to export.");

//     const formattedHistory = history.map(entry => 
//       `${entry.sender === 'bot' ? 'ASSISTANT' : 'USER'}: ${entry.content}`
//     ).join('\n\n');

//     const blob = new Blob([`LearnBridge AI NEURAL LOGS\nVersion: 2.4.0\n\n${formattedHistory}`], { type: 'text/plain' });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = `neural_logs_${new Date().getTime()}.txt`;
//     link.click();
//     URL.revokeObjectURL(url);
//   };

//   const flow = {
//     start: {
//       message: "Neural Core Online. I am your LearnBridge AI Assistant. How can I help with your linguistics today?",
//       path: "process"
//     },
//     process: {
//       message: async (params) => {
//         try {
//           const response = await fetch('http://localhost:5000/api/chat/language-assistant', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ message: params.userInput }),
//           });
//           const data = await response.json();
//           return data.reply || "I encountered a processing gap. Please rephrase.";
//         } catch (error) {
//           return "Connection to LearnBridge AI Engine failed. Ensure the server is active on port 5000.";
//         }
//       },
//       path: "process"
//     }
//   };

//   const settings = {
//     general: { 
//       primaryColor: "#3b82f6", 
//       fontFamily: "Plus Jakarta Sans, sans-serif", 
//       showFooter: false 
//     },
//     header: { 
//       title: "Language Assistant ", 
//       showAvatar: true 
//     },
//     botBubble: { simulatedTyping: true },
//     chatHistory: { storageKey: "LearnBridge AI_chat_history" },
//     // NEW: Download button in the chat interface
//     controlBar: {
//       elements: [
//         {
//           type: "button",
//           content: "💾 Save Logs",
//           onClick: exportChatHistory,
//           style: { background: "#1e293b", color: "#3b82f6", border: "1px solid #3b82f6", borderRadius: "8px", fontSize: "12px", cursor: "pointer" }
//         }
//       ]
//     }
//   };

//   const styles = {
//     chatWindowStyle: { backgroundColor: "transparent", width: "100%", maxWidth: "800px", height: "600px" }
//   };

//   return (
//     <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
//       <style>{`
//         :root { --bg: #030712; --primary: #3b82f6; }
//         .app-shell { background: var(--bg); min-height: 100vh; position: relative; display: flex; flex-direction: column; align-items: center; overflow: hidden; }
//         .app-shell::before { content: ''; position: fixed; inset: 0; background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.1), transparent 80%); }
//         main { position: relative; z-index: 10; width: 100%; max-width: 900px; padding: 40px 20px; }
//         .rcb-chat-window { background: rgba(15, 23, 42, 0.8) !important; backdrop-filter: blur(20px) !important; border: 1px solid rgba(255,255,255,0.1) !important; border-radius: 24px !important; }
//         .back-nav { background: none; border: none; color: white; cursor: pointer; font-weight: 800; margin-bottom: 20px; display: flex; align-items: center; gap: 8px; transition: 0.3s; }
//         .back-nav:hover { color: var(--primary); transform: translateX(-5px); }
//       `}</style>

//       <main>
//         <button className="back-nav" onClick={() => navigate('/')}>← ENGINE HOME</button>
//         <header style={{ textAlign: 'center', marginBottom: '30px' }}>
//           <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Neural <span style={{ color: 'var(--primary)' }}>Assistant</span></h1>
//         </header>
//         <ChatBot flow={flow} settings={settings} styles={styles} />
//       </main>
//     </div>
//   );
// }

// export default LanguageAssistant;







import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBot from 'react-chatbotify';

function LanguageAssistant() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const exportChatHistory = () => {
    const history = JSON.parse(localStorage.getItem("LearnBridge AI_chat_history") || "[]");
    if (history.length === 0) return alert("No active neural logs to export.");

    const formattedHistory = history.map(entry => 
      `${entry.sender === 'bot' ? 'ASSISTANT' : 'USER'}: ${entry.content}`
    ).join('\n\n');

    const blob = new Blob([`LearnBridge AI NEURAL LOGS\n\n${formattedHistory}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `neural_logs_${new Date().getTime()}.txt`;
    link.click();
  };

  const flow = {
    start: {
      message: "Neural Core Online. I am your LearnBridge AI Assistant. How can I help with your linguistics today?",
      path: "process"
    },
    process: {
      message: async (params) => {
        try {
          const response = await fetch('http://localhost:5000/api/chat/language-assistant', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: params.userInput }),
          });
          const data = await response.json();
          return data.reply || "I encountered a processing gap.";
        } catch (error) {
          return "Connection to LearnBridge AI Engine failed.";
        }
      },
      path: "process"
    }
  };

  const settings = {
    general: { 
      primaryColor: "#3b82f6", 
      fontFamily: "Plus Jakarta Sans, sans-serif", 
      showFooter: false,
      embedded: true, // CRITICAL: This opens the chatbot immediately on page load
      isOpen: true,   // Ensures the window starts in the open state
    },
    header: { 
      title: "Language Assistant", 
      showAvatar: true 
    },
    botBubble: { simulatedTyping: true },
    chatHistory: { storageKey: "LearnBridge AI_chat_history" },
    controlBar: {
      elements: [
        {
          type: "button",
          content: "💾 Save Logs",
          onClick: exportChatHistory,
          style: { background: "#1e293b", color: "#3b82f6", border: "1px solid #3b82f6", borderRadius: "8px", padding: "5px 10px", cursor: "pointer" }
        }
      ]
    }
  };

  // Styles adjusted for a full-page "Embedded" look
  const styles = {
    chatWindowStyle: { 
      backgroundColor: "transparent", 
      width: "100%", 
      maxWidth: "850px", 
      height: "70vh", // Makes it tall and immersive
      margin: "0 auto"
    }
  };

  return (
    <div className="app-shell" style={{ '--m-x': `${mousePos.x}px`, '--m-y': `${mousePos.y}px` }}>
      <style>{`
        :root { --bg: #030712; --primary: #3b82f6; }
        .app-shell { background: var(--bg); min-height: 100vh; display: flex; flex-direction: column; align-items: center; }
        .app-shell::before { content: ''; position: fixed; inset: 0; background: radial-gradient(600px circle at var(--m-x) var(--m-y), rgba(59, 130, 246, 0.1), transparent 80%); }
        main { position: relative; z-index: 10; width: 100%; max-width: 1000px; padding: 40px 20px; }
        .back-nav { background: none; border: none; color: white; cursor: pointer; font-weight: 800; margin-bottom: 20px; display: flex; align-items: center; gap: 8px; }
        
        /* Ensures the library doesn't show the floating bubble button */
        .rcb-float-button { display: none !important; }

        .rcb-chat-window { 
          background: rgba(15, 23, 42, 0.8) !important; 
          backdrop-filter: blur(20px) !important; 
          border: 1px solid rgba(255,255,255,0.1) !important; 
          border-radius: 24px !important; 
          box-shadow: 0 20px 50px rgba(0,0,0,0.5) !important;
        }
      `}</style>

      <main>
        <button className="back-nav" onClick={() => navigate('/')}>← ENGINE HOME</button>
        <header style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Neural <span style={{ color: 'var(--primary)' }}>Assistant</span></h1>
        </header>
        
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <ChatBot flow={flow} settings={settings} styles={styles} />
        </div>
      </main>
    </div>
  );
}

export default LanguageAssistant;