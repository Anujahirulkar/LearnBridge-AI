
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBot from 'react-chatbotify';
import { chatWithAssistant } from '../services/api';

function LanguageAssistant() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) =>
      setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener('mousemove', handleMouseMove);

    return () =>
      window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const exportChatHistory = () => {
    const history = JSON.parse(
      localStorage.getItem("LearnBridge AI_chat_history") || "[]"
    );

    if (history.length === 0) {
      return alert("No active neural logs to export.");
    }

    const formattedHistory = history.map(entry =>
      `${entry.sender === 'bot' ? 'ASSISTANT' : 'USER'}: ${entry.content}`
    ).join('\n\n');

    const blob = new Blob(
      [`LearnBridge AI NEURAL LOGS\n\n${formattedHistory}`],
      { type: 'text/plain' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `neural_logs_${new Date().getTime()}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const flow = {
    start: {
      message: "Neural Core Online. I am your LearnBridge AI Assistant. How can I help with your linguistics today?",
      path: "process"
    },

    process: {
      message: async (params) => {
        try {
          const data = await chatWithAssistant(params.userInput);

          return data.reply || "I encountered a processing gap.";

        } catch (error) {
          console.error("Language Assistant Error:", error);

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
      embedded: true,
      isOpen: true,
    },

    header: {
      title: "Language Assistant",
      showAvatar: true
    },

    botBubble: {
      simulatedTyping: true
    },

    chatHistory: {
      storageKey: "LearnBridge AI_chat_history"
    },

    controlBar: {
      elements: [
        {
          type: "button",
          content: "💾 Save Logs",
          onClick: exportChatHistory,
          style: {
            background: "#1e293b",
            color: "#3b82f6",
            border: "1px solid #3b82f6",
            borderRadius: "8px",
            padding: "5px 10px",
            cursor: "pointer"
          }
        }
      ]
    }
  };

  const styles = {
    chatWindowStyle: {
      backgroundColor: "transparent",
      width: "100%",
      maxWidth: "850px",
      height: "70vh",
      margin: "0 auto"
    }
  };

  return (
    <div
      className="app-shell"
      style={{
        '--m-x': `${mousePos.x}px`,
        '--m-y': `${mousePos.y}px`
      }}
    >
      <style>{`
        :root {
          --bg: #030712;
          --primary: #3b82f6;
        }

        .app-shell {
          background: var(--bg);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .app-shell::before {
          content: '';
          position: fixed;
          inset: 0;
          background: radial-gradient(
            600px circle at var(--m-x) var(--m-y),
            rgba(59, 130, 246, 0.1),
            transparent 80%
          );
        }

        main {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1000px;
          padding: 40px 20px;
        }

        .back-nav {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-weight: 800;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .rcb-float-button {
          display: none !important;
        }

        .rcb-chat-window {
          background: rgba(15, 23, 42, 0.8) !important;
          backdrop-filter: blur(20px) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 24px !important;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5) !important;
        }
      `}</style>

      <main>
        <button
          className="back-nav"
          onClick={() => navigate('/')}
        >
          ← ENGINE HOME
        </button>

        <header style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800'
          }}>
            Neural <span style={{
              color: 'var(--primary)'
            }}>Assistant</span>
          </h1>
        </header>

        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center'
        }}>
          <ChatBot
            flow={flow}
            settings={settings}
            styles={styles}
          />
        </div>
      </main>
    </div>
  );
}

export default LanguageAssistant;
