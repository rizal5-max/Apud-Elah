import { GoogleGenAI } from "@google/genai";

export const generateWeddingWish = async (guestName: string) => {
  try {
    // Initialize Gemini with the required named parameter and direct environment variable access
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, elegant, and poetic wedding wish in Indonesian for a couple named Mahfud (Apud) and Elah (Laelah) from their friend ${guestName}. Keep it under 20 words.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    // Correctly access the .text property from the response object
    return response.text?.trim() || "Selamat berbahagia Mahfud & Elah!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Semoga cinta kalian abadi selamanya.";
  }
};