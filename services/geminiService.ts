
import { GoogleGenAI } from "@google/genai";

export const generateVideoPrompt = async (topic: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a highly descriptive and visually stunning video generation prompt for a 5-second video about: ${topic}. Focus on cinematic lighting, motion, and style. Return only the prompt text.`,
  });
  return response.text?.trim() || `A cinematic video of ${topic}`;
};

export const startVideoGeneration = async (prompt: string, aspectRatio: '16:9' | '9:16' = '16:9') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    }
  });

  return operation;
};

export const pollVideoOperation = async (operationId: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  return await ai.operations.getVideosOperation({ operation: operationId });
};

export const fetchVideoBlob = async (uri: string): Promise<string> => {
  const response = await fetch(`${uri}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
