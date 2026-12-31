LearnBridge AI – System Architecture



1\. Overview



LearnBridge AI is an AI-powered multilingual content localization platform. It uses a React frontend, Node.js backend, and AI-powered services to process and localize educational content.



2\. High-Level Architecture





&#x20;                USER

&#x20;                  |

&#x20;                  v

&#x20;         REACT FRONTEND

&#x20;         (HTML, CSS, JS)

&#x20;                  |

&#x20;                  v

&#x20;         NODE.JS + EXPRESS

&#x20;            BACKEND

&#x20;                  |

&#x20;         +--------+---------+

&#x20;         |        |         |

&#x20;         v        v         v

&#x20;      GEMINI    WHISPER   OTHER AI

&#x20;        AI       STT      SERVICES

&#x20;         |        |         |

&#x20;         +--------+---------+

&#x20;                  |

&#x20;                  v

&#x20;          PROCESSED CONTENT

&#x20;                  |

&#x20;                  v

&#x20;            USER OUTPUT





3\. Frontend Layer



Technology: React.js



Responsibilities:

\- Provides the user interface.

\- Accepts text, audio, and video-related inputs.

\- Displays translated and summarized content.

\- Provides access to the Language Assistant.

\- Communicates with backend APIs.



Important folders:

\- `client/src/components/` – Reusable UI components.

\- `client/src/pages/` – Application pages.

\- `client/src/services/` – API and service logic.

\- `client/src/hooks/` – Custom React hooks.



4\. Backend Layer



Technology: Node.js and Express.js



Responsibilities:

\- Handles frontend API requests.

\- Processes content-related operations.

\- Integrates AI services.

\- Manages audio and video processing workflows.

\- Coordinates Python-based speech recognition scripts.



Main entry point:



server/index.js



5\. AI and Speech Processing



Google Gemini AI

Used for AI-powered language-related operations and assistant functionality.



Whisper Speech Recognition

Python-based Whisper scripts support speech-to-text processing.



Related files:

\-  server/whisper\_stt.py

\-  server/transcribe.py

\-  server/youtube\_transcribe.py



Additional Integrations

The backend dependencies also include Google Cloud Speech, Google Cloud Translation, Google Cloud Text-to-Speech, OpenAI, and AssemblyAI.



Actual usage depends on the implemented application workflows and configured API credentials.



6\. Communication Flow



1\. User interacts with the React application.

2\. Frontend sends a request to the Express backend.

3\. Backend processes the request.

4\. Required AI or speech-processing service is invoked.

5\. Backend receives and prepares the result.

6\. Result is returned to the frontend.

7\. Frontend displays the output to the user.



7\. Local Development Configuration



|    Component       |       Default Address        |

|                    |                              |

| React Frontend     |    http://localhost:3000`    |

| Node.js Backend    |    http://localhost:5000`    |

| Backend API Base   |    http://localhost:5000/api |



8\. Security Considerations



\- API credentials are stored in local environment variables.

\- `.env` files must not be committed to GitHub.

\- Service-account credentials must remain private.

\- Frontend and backend communication should use HTTPS in production.

\- Production API URLs should be configured securely.



9\. Future Enhancements



\- Production deployment.

\- Environment-based API configuration.

\- Improved error handling and logging.

\- Additional language support.

\- Enhanced content processing workflows.



Project: LearnBridge AI  

Architecture: React + Node.js + Express + AI Services  

Documentation: System Architecture

