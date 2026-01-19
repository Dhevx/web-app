
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askTutor = async (question: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: "You are Lumina, a brilliant and encouraging AI tutor. Your goal is to explain concepts simply and clearly to students. Be friendly, use analogies, and keep responses concise but deeply educational. If a user asks something not related to learning, politely steer them back to a educational topic.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble connecting to my brain right now. Please try again in a moment!";
  }
};
