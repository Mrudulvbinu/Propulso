const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enhanced CORS configuration
const corsOptions = {
  origin: "http://localhost:3000",
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use(express.json());

// Verify API key is loaded
console.log(
  "Perplexity API Key:",
  process.env.PERPLEXITY_API_KEY ? "Loaded" : "Missing"
);

// Perplexity API endpoint with better error handling
app.post("/api/chat", async (req, res) => {
  try {
    const { message, conversation = [] } = req.body;

    if (!process.env.PERPLEXITY_API_KEY) {
      throw new Error("Perplexity API key not configured");
    }

    const messages = [
      {
        role: "system",
        content: "You are an AI assistant...",
      },
      ...conversation,
      { role: "user", content: message },
    ];

    const response = await axios.post(
      "https://api.perplexity.ai/chat/completions",
      {
        model: "sonar-small-chat",
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 10000, // 10 second timeout
      }
    );

    const aiMessage = response.data.choices[0].message.content;

    res.json({
      success: true,
      message: aiMessage,
      docs: [], // Add real docs if available
      usage: response.data.usage,
    });
  } catch (error) {
    console.error("API Error:", error.message);
    console.error("Error Details:", error.response?.data || error.stack);

    res.status(500).json({
      success: false,
      error: error.message,
      details: error.response?.data || null,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
