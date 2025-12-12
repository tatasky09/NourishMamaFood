
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Trimester, AnalysisResult, NutritionMetric } from "../types";

const API_KEY = process.env.API_KEY || '';

export const geminiService = {
  async generateMealInspiration(prompt: string, foodStyle: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const stylePrompt = foodStyle && foodStyle !== 'Feeling Lucky' && foodStyle !== 'None' ? ` in ${foodStyle} style` : '';
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `A bright, clean, high-quality, photorealistic food photography of a pregnancy-safe meal: ${prompt}${stylePrompt}. Natural soft lighting, appealing presentation, modern ceramic plate, soft background. Strictly no raw meat, raw eggs, unpasteurized cheese, or high-mercury fish.`,
      config: {
        numberOfImages: 1,
        aspectRatio: '1:1',
        outputMimeType: 'image/jpeg'
      },
    });

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  },

  async generateRecipe(mealDescription: string, trimester: Trimester): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a professional chef and pregnancy nutritionist. Provide a detailed, easy-to-follow recipe for: "${mealDescription}".
      The user is in her ${trimester} trimester.
      
      Format your response in clear Markdown:
      - Title
      - Prep & Cook Time
      - Ingredients (ensure all are pregnancy-safe)
      - Step-by-step Instructions
      - Nutritional Tip for the ${trimester} trimester.
      
      Safety reminder: No raw eggs, no unpasteurized dairy, no high-mercury fish, no raw sprouts. All meat must be well-done.`,
    });

    return response.text;
  },

  async analyzeMealImage(base64Image: string, trimester: Trimester): Promise<AnalysisResult> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image.split(',')[1]
              }
            },
            {
              text: `You are a board-certified nutritionist specializing in prenatal health. 
              Analyze this meal for a woman in her ${trimester} trimester.
              1. Identify all food components.
              2. Estimate portion sizes and calories.
              3. Check safety against pregnancy guidelines (no raw eggs, unpasteurized dairy, etc.).
              4. Return a structured JSON response with detailed nutritional metrics.`
            }
          ]
        }
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  metric: { type: Type.STRING },
                  value: { type: Type.STRING },
                  comment: { type: Type.STRING }
                },
                required: ['metric', 'value', 'comment']
              }
            },
            components: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            safetyStatus: { 
              type: Type.STRING,
              description: 'One of: Safe, Caution, Unsafe'
            },
            overallAssessment: { type: Type.STRING }
          },
          required: ['items', 'components', 'safetyStatus', 'overallAssessment']
        }
      }
    });

    return JSON.parse(response.text) as AnalysisResult;
  },

  async getFollowUpSuggestion(trimester: Trimester, lastMealSummary: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Trimester: ${trimester}
      Last Meal Summary: ${lastMealSummary}
      
      Provide a single, actionable, and highly encouraging suggestion for the user's next snack. 
      Detect a nutritional gap (like iron, calcium, folate, or vitamin D) based on the last meal and explain why it is crucial for the ${trimester} trimester. 
      Use a warm, empathetic tone. Keep it simple and jargon-free. Always ensure it's pregnancy safe.`,
    });

    return response.text;
  },

  async getHealthierAlternative(craving: string, trimester: Trimester): Promise<{ alternative: string, why: string, imagePrompt: string }> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            alternative: { type: Type.STRING, description: 'Short name of the healthy alternative.' },
            why: { type: Type.STRING, description: 'Exactly one short sentence explaining the main nutritional benefit.' },
            imagePrompt: { type: Type.STRING, description: 'A detailed prompt for an image generator.' }
          },
          required: ['alternative', 'why', 'imagePrompt']
        }
      },
      contents: `The user is in her ${trimester} trimester and is craving: "${craving}".
      Suggest a healthier, pregnancy-safe alternative.
      Provide a short name and ONE very short sentence explaining why it's better.`,
    });

    return JSON.parse(response.text);
  },

  async generateAlternativeImage(prompt: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `Bright, high-quality food photography of ${prompt}. Natural lighting, clean plate, appetizing, pregnancy safe.`,
      config: {
        numberOfImages: 1,
        aspectRatio: '1:1',
        outputMimeType: 'image/jpeg'
      },
    });

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  }
};
