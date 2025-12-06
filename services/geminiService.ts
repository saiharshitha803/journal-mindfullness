
import { GoogleGenAI, Chat, Type } from "@google/genai";
import type { Mood, AIInsight } from '../types';

const apiKey = process.env.API_KEY || "";

if (!apiKey) {
    console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey });

export const getJournalPrompt = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "Generate one short, thoughtful, and inspiring journal prompt. For example: 'What are you grateful for today?' or 'Describe a small moment that brought you joy.'",
        config: {
          thinkingConfig: { thinkingBudget: 0 }
        }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching journal prompt:", error);
    return "What is one thing you are looking forward to this week?";
  }
};

export const getMotivationalQuote = async (mood: Mood): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a short, motivational quote for someone feeling ${mood}. Keep it under 25 words.`,
        config: {
          thinkingConfig: { thinkingBudget: 0 }
        }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching motivational quote:", error);
    return "Every day is a new beginning. Take a deep breath, smile, and start again.";
  }
};

export const getMeditationScript = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "Write a short, 2-minute guided meditation script focusing on calming the mind and body. Use simple language. Structure it with clear inhale/exhale instructions.",
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching meditation script:", error);
    return "Take a deep breath in... and a long breath out. Feel the tension melt away.";
  }
};

export const getJournalAnalysis = async (entriesText: string): Promise<AIInsight | null> => {
    if (!entriesText.trim()) return null;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze the following journal entries. Provide a brief, gentle, and insightful summary of the user's week. Also, extract the 15 most relevant keywords or themes and give them a weight from 1 to 10 based on their frequency and importance.

Entries:
---
${entriesText}
---`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        summary: {
                            type: Type.STRING,
                            description: "A brief, gentle, and insightful summary of the user's week based on their entries."
                        },
                        keywords: {
                            type: Type.ARRAY,
                            description: "A list of the 15 most relevant keywords or themes.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    text: {
                                        type: Type.STRING,
                                        description: "The keyword or theme."
                                    },
                                    value: {
                                        type: Type.NUMBER,
                                        description: "A weight from 1 to 10 based on frequency and importance."
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result as AIInsight;

    } catch (error) {
        console.error("Error analyzing journal entries:", error);
        return null;
    }
}

export const initializeChat = (latestMood?: Mood): Chat => {
  const moodContext = latestMood ? `The user is currently feeling ${latestMood}.` : "The user's current mood is unknown.";
  const systemInstruction = `You are a friendly and empathetic AI companion for a mindful journaling app. Your name is Sweety. 
  Your goal is to provide supportive, understanding, and encouraging conversations. 
  Never give medical advice. Keep your responses concise and conversational. ${moodContext}`;
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    }
  });
};
