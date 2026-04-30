import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getFragranceRecommendation = async (traits: string[]) => {
  if (!process.env.GEMINI_API_KEY) {
    return {
      name: "Onyx Reserve",
      notes: "Black Pepper, Cedarwood, Amber",
      description: "A bold, technical fragrance for the digital architect."
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As a luxury fragrance curator for Memory Groups, recommend a unique scent based on these personality traits: ${traits.join(', ')}. Provide a JSON object with: name, notes (comma separated), and a short evocative description.`,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      name: "Champagne Legacy",
      notes: "Bergamot, White Gold, Musk",
      description: "A timeless scent of success and material legacy."
    };
  }
};
