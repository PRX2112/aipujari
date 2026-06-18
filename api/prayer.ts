import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { deity, language } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a short, inspiring daily prayer or darshan thought dedicated to ${deity || "the divine"}. Also mention any brief relevant festival or auspicious timing for today if applicable (just invent a brief meaningful daily planetary reflection if no festival). Limit to 2 paragraphs. ONLY respond in ${language || "English"} language.`,
      config: {
        systemInstruction: "You are a warm, traditional Hindu priest giving a morning blessing.",
      },
    });
    res.json({ result: response.text });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
