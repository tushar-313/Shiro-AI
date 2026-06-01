const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk'); // Import the new Groq SDK
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));

// Initialize the Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/api/chat', async (req, res) => {
  try {
    const { command } = req.body;

    if (!command) {
      console.error("Backend Error: No command found in request body.");
      return res.status(400).json({ error: "Missing command text" });
    }

    console.log(`Received command from frontend: "${command}"`);

    // Call the Groq API
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are Shiro, a helpful and concise voice assistant. Give short, direct answers. Do not use markdown, bolding, or bullet points. Speak naturally."
        },
        {
          role: "user",
          content: command
        }
      ],
      // Llama 3 8B is Meta's model. It is incredibly fast and perfect for quick voice tasks.
      model: "llama-3.1-8b-instant", 
      temperature: 0.7, 
    });

    // Extract the text from Groq's response object
    const replyText = response.choices[0]?.message?.content || "I couldn't process that.";
    console.log(`Groq response: "${replyText}"`);

    // Send successful response back to React
    res.json({ reply: replyText });

  } catch (error) {
    console.error("--- BACKEND CRASH LOG ---");
    console.error(error);
    console.error("-------------------------");
    
    // Handle potential rate limits (though Groq's free tier is much higher)
    if (error.status === 429) {
      return res.status(429).json({ 
        error: "Quota exceeded", 
        reply: "I have reached my API rate limit. Please try again in a minute." 
      });
    }

    res.status(500).json({ error: "Internal Server Error", details: error.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Shiro Backend (Powered by Groq) running on http://localhost:${PORT}`);
});