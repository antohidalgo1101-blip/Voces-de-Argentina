import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found in process.env.API_KEY");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateArtistBio = async (artistName: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Gemini API Key missing. Please configure it to see dynamic content.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, hype, and engaging biography (max 100 words) for the Argentine artist ${artistName}. Focus on their style, biggest hits, and impact on the genre. Use Spanish.`,
    });
    return response.text || "No bio available.";
  } catch (error) {
    console.error("Error generating bio:", error);
    return "Could not generate bio at this time.";
  }
};

export const chatWithGemini = async (message: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  const ai = getClient();
  if (!ai) return "API Key missing.";

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history,
      config: {
        systemInstruction: "You are an expert on Argentine Urban Music (Trap, Reggaeton, Pop). You know everything about Duki, Emilia, Bizarrap, etc. Keep answers concise, energetic, and use Argentine slang casually where appropriate. Reply in Spanish."
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "";
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, I had trouble connecting to the music verse.";
  }
};
