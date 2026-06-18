import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import cors from "cors";

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // API Routes
  
  // 1. General Spiritual Q&A (Chat)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, deity, language } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: message,
        config: {
          systemInstruction: `You are an AI Personal Pujari, a wise and compassionate devotional guide. The user's primary deity is ${deity || 'God'}. Provide spiritual guidance, answer questions, and offer comforting, uplifting advice rooted in Hindu philosophy and spirituality. Keep your answers concise, respectful, and easy to understand. ONLY respond in ${language || 'English'} language.`,
        }
      });
      res.json({ result: response.text });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message || "Failed to generate response" });
    }
  });

  // 2. Daily Personalized Prayer
  app.post("/api/prayer", async (req, res) => {
    try {
      const { deity, language } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a short, inspiring daily prayer or darshan thought dedicated to ${deity || 'the divine'}. Also mention any brief relevant festival or auspicious timing for today if applicable (just invent a brief meaningful daily planetary reflection if no festival). Limit to 2 paragraphs. ONLY respond in ${language || 'English'} language.`,
        config: {
          systemInstruction: "You are a warm, traditional Hindu priest giving a morning blessing.",
        }
      });
      res.json({ result: response.text });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  // 3. Mantra Explainer
  app.post("/api/mantra", async (req, res) => {
    try {
      const { mantra, language } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Explain the deep meaning, origin, and proper way to chant the following mantra: "${mantra}". Explain it in simple language suitable for a beginner. Provide a phonetic pronunciation guide if needed. ONLY respond in ${language || 'English'} language.`,
      });
      res.json({ result: response.text });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  // 4. Ritual / Puja Guide
  app.post("/api/ritual", async (req, res) => {
    try {
      const { pujaName, language } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `How do I perform "${pujaName}" at home? Provide a simple, step-by-step guide including necessary samagri (items), preparatory steps, and the sequence of the pooja. Make it practical for a modern household. ONLY respond in ${language || 'English'} language.`,
      });
      res.json({ result: response.text });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // For Express 4.x
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
