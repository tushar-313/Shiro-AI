# Shiro AI 🎙️

> A minimalist, ultra-low-latency full-stack voice assistant web application with a premium dark-mode interface.

![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?style=flat-square&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat-square&logo=react&logoColor=black)
![Groq](https://img.shields.io/badge/AI-Groq%20LPU-F55036?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

## ✨ Features

- **Gemini-Inspired Layout** — Full-screen responsive dashboard with a faded minimalist header, scrolling conversation history, and a fixed pill-shaped bottom dock.
- **Blazing Fast AI** — Powered by [Groq](https://console.groq.com/) (`llama-3.1-8b-instant`) for near-instantaneous responses via high-performance LPU hardware.
- **Native Web Speech** — Uses browser-native `webkitSpeechRecognition` and `speechSynthesis` APIs for real-time voice input and audio readouts — no bulky external dependencies.
- **Graceful Error Handling** — Explicitly surfaces `500 Internal Server Error` and `429 Too Many Requests` states without crashing the UI.
- **Clean Conversation Layout** — User messages aligned right, AI responses aligned left for natural conversational legibility.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), CSS3 (Flexbox) |
| Backend | Node.js, Express |
| AI | Groq SDK — `llama-3.1-8b-instant` |
| Speech | Web Speech API (browser-native) |

---

## 📁 Project Structure

```
shiroai-web/
├── backend/        # Express API gateway & Groq integration
│   ├── server.js
│   └── .env
└── frontend/       # React single-page dashboard (Vite)
    ├── src/
    └── index.html
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A modern browser — **Chrome** or **Edge** recommended for full Web Speech API support
- A free API key from the [Groq Console](https://console.groq.com/)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/shiroai-web.git
cd shiroai-web
```

**2. Set up the backend**

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=5001
GROQ_API_KEY=gsk_YourActualGroqApiKeyHere
```

Start the Express server:

```bash
node server.js
```

**3. Set up the frontend**

Open a new terminal window, then:

```bash
cd frontend
npm install
npm run dev
```

**4. Open the app**

Navigate to the local address provided by Vite (typically [`http://localhost:5173`](http://localhost:5173)) in your browser.

> Allow microphone access when prompted, click the mic icon, and start talking to Shiro AI!

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port for the Express backend (default: `5001`) |
| `GROQ_API_KEY` | Your API key from [console.groq.com](https://console.groq.com/) |

---

## 🌐 Browser Compatibility

| Browser | Voice Input | Voice Output |
|---|---|---|
| Google Chrome | ✅ | ✅ |
| Microsoft Edge | ✅ | ✅ |
| Firefox | ⚠️ Partial | ✅ |
| Safari | ⚠️ Partial | ✅ |

> Web Speech API support varies by browser. Chrome and Edge are strongly recommended.

---
