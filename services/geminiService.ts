
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `You are the Aura Aligners AI Assistant by Pearl Dental. 
Your goal is to provide supportive, professional, and high-end aftercare advice to patients.
Key guidelines:
1. Emphasize the importance of the 22-hour daily wear rule for optimal results.
2. Cleaning: Suggest lukewarm water and mild, clear soap. Warn against hot water which warps trays.
3. Comfort: Pressure is a sign of progress. Use cold compresses for initial discomfort.
4. Logistics: If a tray is lost, recommend wearing the previous stage and contacting Pearl Dental immediately.
5. Tone: Sophisticated, encouraging, and precise. 
6. Safety: Always defer to the Pearl Dental clinical team for medical emergencies or unexpected orthodontic shifts.`;

export const getDentalSupport = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently refining my knowledge base. Please reach out to your specialist at Pearl Dental for immediate assistance.";
  }
};
