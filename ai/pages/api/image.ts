
import { GoogleGenAI } from "@google/genai";
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (!process.env.API_KEY) {
    return res.status(500).json({ error: 'API Key missing' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-2.5-flash-image (nano banana) for image generation
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [{ text: prompt }]
        },
        config: {
            imageConfig: {
                aspectRatio: "1:1"
            }
        }
    });

    // Iterate through parts to find the inline image data
    let imageUrl = null;
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64EncodeString = part.inlineData.data;
                imageUrl = `data:image/png;base64,${base64EncodeString}`;
                break;
            }
        }
    }

    if (imageUrl) {
        return res.status(200).json({ imageUrl });
    } else {
        return res.status(500).json({ error: 'Failed to generate image' });
    }

  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
