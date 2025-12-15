import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
    if (!aiClient) {
        // Safe check for API Key presence
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
            console.warn("API_KEY not found in process.env");
            return null;
        }
        aiClient = new GoogleGenAI({ apiKey });
    }
    return aiClient;
}

export const createPortfolioChat = (): Chat | null => {
    const ai = getAiClient();
    if (!ai) return null;

    try {
        return ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: AI_SYSTEM_INSTRUCTION,
            }
        });
    } catch (error) {
        console.error("Error creating chat:", error);
        return null;
    }
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
    try {
        const result: GenerateContentResponse = await chat.sendMessage({ message });
        return result.text || "Sorry, I cannot generate a response right now.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Sorry, there was an error with our AI system.";
    }
};