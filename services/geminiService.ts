
import { GoogleGenAI } from "@google/genai";

export const generateBackgroundImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    // We use gemini-2.5-flash-image for image generation tasks
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `An ultra-high-quality, elegant Christmas background suitable for a poster. ${prompt}. Soft festive lighting, warm gold and deep red colors, blurred community hall interior decorated for Christmas, respectful and celebratory atmosphere for elderly people. No text in the image. cinematic lighting, 4k.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};
