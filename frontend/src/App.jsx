import { useState, useRef, useEffect } from 'react';
import './App.css';

// Official Google Material Symbols Microphone Icon
const GoogleMicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor">
    <path d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm0-240Zm-40 520v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Zm40-360q17 0 28.5-11.5T520-520v-240q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760v240q0 17 11.5 28.5T480-480Z"/>
  </svg>
);

function App() {
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setErrorMessage("Web Speech API is not supported in this browser.");
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onresult = async (event) => {
      const spokenText = event.results[0][0].transcript;
      
      setMessages(prev => [...prev, { role: 'user', text: spokenText }]);
      setIsListening(false);
      
      await processCommand(spokenText);
    };

    rec.onerror = (event) => {
      console.error("Speech Error:", event.error);
      setIsListening(false);
    };

    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
  }, []);

  const startListening = () => {
    if (!recognitionRef.current) return;
    setErrorMessage('');
    setIsListening(true);
    try {
      recognitionRef.current.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  const processCommand = async (commandText) => {
    try {
      const res = await fetch('http://localhost:5001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: commandText })
      });
      
      // Handle the 500 Internal Server Error gracefully
      if (res.status === 500) {
         const busyMessage = "Server is busy, please try again.";
         setMessages(prev => [...prev, { role: 'ai', text: busyMessage }]);
         speak(busyMessage);
         return;
      }

      if (!res.ok) {
         throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      
      setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
      speak(data.reply);

    } catch (error) {
      console.error("Backend error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I couldn't connect to the server." }]);
    }
  };

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h2>Shiro AI</h2>
      </header>
      
      <main className="chat-container">
        {messages.length === 0 ? (
          <div className="empty-state">
            <h1 className="greeting">Hello</h1>
            <p className="greeting-sub">How can I help you today?</p>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((msg, index) => (
              <div key={index} className={`message-row ${msg.role}`}>
                <div className="message-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      <footer className="input-area">
         {errorMessage && <div className="error-text">{errorMessage}</div>}
         
         <div className="input-box">
            <div className="input-placeholder">
              {isListening ? "Listening..." : "Click the mic to speak"}
            </div>
            <button 
              onClick={startListening} 
              className={`mic-btn ${isListening ? 'active' : ''}`}
              disabled={isListening}
            >
              <GoogleMicIcon />
            </button>
         </div>
         <div className="disclaimer">
            Shiro AI can make mistakes. Consider verifying important information.
         </div>
      </footer>
    </div>
  );
}

export default App;