// server.js
import express from "express";

const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// POST /api/generate
app.post("/api/generate", (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Missing 'prompt' in request body" });
  }

  // Example: do something with the prompt (dummy response for now)
  const generatedText = `You sent: ${prompt}. Here's your generated response!`;

  res.json({
    success: true,
    prompt,
    result: generatedText,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});