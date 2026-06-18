import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { pujaName, language } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `How do I perform "${pujaName}" at home? Provide a simple, step-by-step guide including necessary samagri (items), preparatory steps, and the sequence of the pooja. Make it practical for a modern household. ONLY respond in ${language || "English"} language.`,
    });
    res.json({ result: response.text });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
