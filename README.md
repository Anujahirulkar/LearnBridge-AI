LearnBridge AI



AI-Powered Multilingual Content Localization Engine



LearnBridge AI is an AI-powered platform designed to make educational and technical content accessible to people across different languages. It helps users understand, translate, summarize, and localize digital content through intelligent AI technologies.



The platform aims to reduce language barriers and make learning resources more accessible to multilingual learners.



🚀 Key Features



\- Text Translation: Translate text into multiple languages.

\- Text Summarization: Generate concise summaries from lengthy content.

\- Audio Localization: Convert speech into text and support multilingual content processing.

\- Video Localization: Extract and process video content for multilingual accessibility.

\- Language Assistant: Interact with an AI-powered assistant for language-related queries.

\- Speech Recognition: Convert spoken content into text using Whisper.

\- Multilingual Support: Help users access content in different languages.



🛠️ Technologies Used



Category                       Technologies



Frontend               React.js, HTML, CSS, JavaScript



Backend                Node.js, Express.js



AI Integration         Google Gemini API



Speech Recognition     Python, Whisper



Package Management     npm



Version Control        Git, GitHub📁 Project Structure





LearnBridge-AI/

│

├── client/

│   ├── public/

│   ├── src/

│   │   ├── components/

│   │   ├── hooks/

│   │   ├── pages/

│   │   └── services/

│   └── package.json

│

├── server/

│   ├── index.js

│   ├── transcribe.py

│   ├── whisper\_stt.py

│   ├── youtube\_transcribe.py

│   ├── .env.example

│   └── package.json

│

├── .gitignore

├── package-lock.json

└── README.md





⚙️ Installation and Setup



1\. Clone the Repository





git clone https://github.com/Anujahirulkar/LearnBridge-AI.git







cd LearnBridge-AI





&#x20;2. Backend Setup





cd server

npm install





Create a `.env` file inside the server directory using `.env.example` as a reference.



Configure the required API credentials in your local `.env` file.



Never upload your actual `.env` file or API keys to GitHub.



Start the backend:





node index.js





3\. Frontend Setup



Open another terminal:



cd client

npm install

npm start





The React application generally runs at:





http://localhost:3000





The backend terminal running port.



Backend runs on port 5000 by default.



API Base URL:

http://localhost:5000/api



🔐 Environment Variables



The backend requires environment variables for the services configured in the project.



Refer to:



server/.env.example





Add your own API credentials to server/.env.



Important:Keep API keys and service-account credentials private.



🎯 Project Objective



The main objective of LearnBridge AI is to improve access to educational and technical learning materials by using AI-powered language processing and multilingual content localization.



It aims to support learners who face language barriers while accessing digital educational resources.



📚 Documentation



Detailed technical documentation is available in the docs folder.



\- \[System Architecture](docs/ARCHITECTURE.md) – LearnBridge AI architecture, components, technologies, and communication flow.



👩‍💻 Developer



Anuja Pravin Hirulkar



GitHub: \[Anujahirulkar](https://github.com/Anujahirulkar)



📄 License



This project is available for learning and educational purposes. Add a formal license if you intend to define reuse and distribution permissions.

