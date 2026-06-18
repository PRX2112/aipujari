import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { message, deity, language } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: `You are an AI Personal Pujari, a wise and compassionate devotional guide. The user's primary deity is ${deity || "God"}. Provide spiritual guidance, answer questions, and offer comforting, uplifting advice rooted in Hindu philosophy and spirituality. Keep your answers concise, respectful, and easy to understand. ONLY respond in ${language || "English"} language.`,
      },
    });
    res.json({ result: response.text });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message || "Failed to generate response" });
  }
}
