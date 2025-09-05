// app.config.js
import 'dotenv/config';

export default {
  expo: {
    // ... your other configurations
    extra: {
      geminiApiKey: process.env.GEMINI_API_KEY,
    },
  },
};