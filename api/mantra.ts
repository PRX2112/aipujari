import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { mantra, language } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Explain the deep meaning, origin, and proper way to chant the following mantra: "${mantra}". Explain it in simple language suitable for a beginner. Provide a phonetic pronunciation guide if needed. ONLY respond in ${language || "English"} language.`,
    });
    res.json({ result: response.text });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
