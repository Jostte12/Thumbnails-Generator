import { GoogleGenAI } from "@google/genai";
import { ThumbnailRequest, GeneratedThumbnail, ModelTier } from "../types";

// We use 'any' for window to access aistudio properties to avoid conflicts 
// with potentially existing global type definitions of Window or AIStudio.

export const checkApiKey = async (): Promise<boolean> => {
  const win = window as any;
  if (win.aistudio && win.aistudio.hasSelectedApiKey) {
    return await win.aistudio.hasSelectedApiKey();
  }
  return !!process.env.API_KEY;
};

export const promptForApiKey = async (): Promise<void> => {
  const win = window as any;
  if (win.aistudio && win.aistudio.openSelectKey) {
    await win.aistudio.openSelectKey();
  } else {
    console.warn("AI Studio key selection not available in this environment.");
  }
};

const getModel = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found. Please select a key.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateThumbnail = async (request: ThumbnailRequest): Promise<GeneratedThumbnail> => {
  const ai = getModel();
  
  // Construct a detailed prompt for the model
  const prompt = `
    Create a YouTube video thumbnail based on the provided input image.
    
    1. **Subject Transformation**: Modify the person in the image to have a "${request.emotion}" facial expression. Keep their identity recognizable but match the emotion intensely.
    2. **Background & Theme**: Generate a background that fits a "${request.style}" visual style.
    ${request.description ? `3. **Specific Details**: Incorporate the following description into the scene: "${request.description}".` : ''}
    4. **Text Overlay**: Add the text "${request.title}" to the thumbnail.
    5. **Text Style**: The text typography and effects should strictly follow the "${request.style}" aesthetic.
    6. **Text Intensity**: The text dominance is set to ${request.textIntensity}% (where 0% is discrete/subtle and 100% is massive/imposing/clickbait). Adjust font size, weight, and effects accordingly.
    
    Ensure the final image looks like a high-quality, professional YouTube thumbnail.
  `;

  // Remove data URL prefix if present for the API call
  const cleanBase64 = request.imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

  // Select model based on tier
  // Pro: gemini-3-pro-image-preview
  // Standard: gemini-2.5-flash-image
  const modelName = request.tier === ModelTier.PRO 
    ? 'gemini-3-pro-image-preview' 
    : 'gemini-2.5-flash-image';

  // Configure image options
  const imageConfig: any = {
    aspectRatio: request.aspectRatio,
  };

  // imageSize is only supported in Pro model
  if (request.tier === ModelTier.PRO) {
    imageConfig.imageSize = request.imageSize;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              mimeType: 'image/png', // Assuming PNG or standard image type for upload
              data: cleanBase64,
            },
          },
        ],
      },
      config: {
        imageConfig,
      },
    });

    // Extract image from response
    let imageUrl = '';
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!imageUrl) {
      throw new Error("No image generated.");
    }

    return {
      id: crypto.randomUUID(),
      imageUrl,
      prompt
    };

  } catch (error) {
    console.error("Gemini generation error:", error);
    throw error;
  }
};