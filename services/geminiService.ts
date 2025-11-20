import { GoogleGenAI, Type, Modality } from "@google/genai";
import { StandData, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to convert file to base64
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Step 1: Analyze the user image and generate Stand Stats & Concept
export const generateStandStats = async (
  imagePart: { inlineData: { data: string; mimeType: string } },
  language: Language
): Promise<StandData> => {
  
  // We request all languages regardless of selection to allow instant switching
  const prompt = `
    Analyze the person in this image. Based on their appearance, vibe, and clothing, create a unique "Stand" (from Jojo's Bizarre Adventure) for them.
    
    You must provide the text content in three languages: English (en), Simplified Chinese (zh), and Japanese (ja) for EVERY text field.

    1. Give the user a stylized "Jojo Name".
    2. Name the Stand (reference a classic rock song, band, or album).
    3. Assign stats (Power, Speed, Range, Durability, Precision, Potential) from A (Infinite/Godly) to E (Very Weak).
    4. Create 2 unique abilities related to the visual theme of the user or a creative abstract concept.
    5. Provide a short catchy battle cry/catchphrase.
    6. Provide a short visual description of the stand to guide an artist (This specific field must always be in English for the image generator).
  `;

  const localizedStringSchema = {
    type: Type.OBJECT,
    properties: {
      en: { type: Type.STRING },
      zh: { type: Type.STRING },
      ja: { type: Type.STRING }
    }
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [imagePart, { text: prompt }]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          userJojoName: localizedStringSchema,
          standName: localizedStringSchema,
          standStats: {
            type: Type.OBJECT,
            properties: {
              power: { type: Type.STRING },
              speed: { type: Type.STRING },
              range: { type: Type.STRING },
              durability: { type: Type.STRING },
              precision: { type: Type.STRING },
              potential: { type: Type.STRING },
            }
          },
          abilities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: localizedStringSchema,
                description: localizedStringSchema
              }
            }
          },
          catchphrase: localizedStringSchema,
          description: { type: Type.STRING, description: "A visual description of the stand for image generation purposes. ALWAYS IN ENGLISH." }
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to generate stand stats");
  return JSON.parse(text) as StandData;
};

// Step 2: Edit the user's image to become Anime Style + Add the Stand
export const generateJojoArt = async (
  imagePart: { inlineData: { data: string; mimeType: string } },
  standDescription: string
): Promise<string> => {
  
  const prompt = `
    Transform this photo into a high-quality anime illustration in the style of Jojo's Bizarre Adventure (specifically Part 5 Golden Wind style).
    1. The person in the photo should be redrawn as a Jojo character: heavy shading, dramatic fashion-pose, detailed facial lines, vibrant colors (purple, gold, cyan).
    2. Behind the person, draw their 'Stand' (Spirit Guardian). Visual description of stand: ${standDescription}.
    3. Add floating Katakana sound effects (SFX) like "ゴゴゴ" (Gogogo) in the background.
    4. Keep the composition similar to the original photo but exaggerated and dramatic.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        imagePart,
        { text: prompt }
      ]
    },
    config: {
      responseModalities: [Modality.IMAGE]
    }
  });

  const part = response.candidates?.[0]?.content?.parts?.[0];
  if (part && part.inlineData) {
    const base64ImageBytes = part.inlineData.data;
    return `data:image/png;base64,${base64ImageBytes}`;
  }
  
  throw new Error("Failed to generate art");
};