import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types";

// Helper to convert File to base64
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeImage = async (
  file: File,
  mode: 'animal' | 'crop' | 'soil',
  language: Language
) => {
  // Use process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-flash";

  const base64Data = await fileToGenerativePart(file);
  
  let prompt = "";
  let languageInstruction = language === Language.CHICHEWA 
    ? "Provide the response entirely in Chichewa (Malawian local language)." 
    : "Provide the response in English.";

  if (mode === 'animal') {
    prompt = `
      You are an expert veterinary assistant for rural farmers in Malawi (ULIMI Mmanja).
      Your expertise covers: Cattle, Goats, Sheep, Pigs, and Poultry.
      Analyze this image of an animal.
      1. Identify the animal and the likely disease or condition.
      2. Provide 'First Aid' using locally available materials (traditional or household items safe for animals).
      3. Provide 'Veterinary Medicine' recommendations (specific drug names available in Malawi).
      4. Provide prevention tips relevant to Malawian farming context.
      ${languageInstruction}
    `;
  } else if (mode === 'crop') {
    prompt = `
      You are an expert agriculturalist for Malawi (ULIMI Mmanja).
      Your expertise covers: Maize, Cassava, Sweet Potatoes, Sorghum, Millet, Pulses, Rice, Tobacco, Tea, Coffee, Cotton, Groundnuts, Sugarcane.
      Analyze this image of a crop/plant.
      1. Identify the crop and the disease/pest.
      2. Provide a local treatment (organic/traditional methods, e.g. Neem, Ash).
      3. Provide chemical/medicine recommendations available in Malawi.
      ${languageInstruction}
    `;
  } else if (mode === 'soil') {
    prompt = `
      You are an expert soil scientist for Malawi.
      Analyze this image of farm soil.
      1. Identify the soil type (e.g., Red Clay, Sandy Loam) -> Title.
      2. Describe its characteristics -> Description.
      3. Suggest organic fertilizers (Manure, Compost, crop residues) -> Local Solution.
      4. Suggest chemical fertilizers (NPK, Urea, Limestone if acidic) -> Professional Solution.
      5. List suitable crops for this soil type -> Guidance.
      ${languageInstruction}
    `;
  }

  const response = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: file.type,
            data: base64Data
          }
        },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Name of disease, soil type, or condition" },
          description: { type: Type.STRING, description: "Brief explanation of what is seen" },
          localSolution: { type: Type.STRING, description: "First aid or local/organic remedy" },
          professionalSolution: { type: Type.STRING, description: "Veterinary drugs or chemical fertilizers" },
          guidance: { type: Type.STRING, description: "Additional advice or prevention tips" }
        }
      }
    }
  });

  if (!response.text) {
      throw new Error("No response from AI");
  }

  try {
      // Clean up potential markdown formatting if strictly JSON isn't returned clean
      let cleanText = response.text.trim();
      if (cleanText.startsWith('```json')) {
          cleanText = cleanText.replace(/^```json/, '').replace(/```$/, '');
      } else if (cleanText.startsWith('```')) {
          cleanText = cleanText.replace(/^```/, '').replace(/```$/, '');
      }
      return JSON.parse(cleanText);
  } catch (e) {
      console.error("Failed to parse AI response", response.text);
      throw new Error("Failed to interpret AI results. Please try again.");
  }
};

export const getChatReply = async (message: string, language: Language, context?: string) => {
    // Use process.env.API_KEY directly as per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";

    const prompt = `
        You are a helpful farming assistant named 'Ulimi AI'.
        The user is a farmer in Malawi.
        Language preference: ${language === Language.CHICHEWA ? "Chichewa" : "English"}.
        ${context ? `Context regarding diagnosis: ${context}` : ""}
        User message: "${message}"
        Your knowledge base covers:
        - Crops: Maize, Cassava, Sweet Potatoes, Sorghum, Millet, Pulses, Rice, Tobacco, Tea, Coffee, Cotton, Groundnuts, Sugarcane.
        - Animals: Cattle, Goats, Sheep, Pigs, Poultry.
        Keep response short, encouraging, and helpful regarding farming.
    `;

    const response = await ai.models.generateContent({
        model,
        contents: prompt
    });
    return response.text;
}

export const generateCropRotationPlan = async (
  currentCrop: string, 
  previousCrop: string, 
  soilType: string, 
  language: Language
) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";

    let languageInstruction = language === Language.CHICHEWA 
    ? "Provide the response entirely in Chichewa (Malawian local language)." 
    : "Provide the response in English.";

    const prompt = `
        You are an expert agronomist in Malawi. Create a 3-season crop rotation plan.
        
        Context:
        - Current Crop: ${currentCrop}
        - Previous Crop: ${previousCrop || 'None/Fallow'}
        - Soil Type: ${soilType}
        
        Rules:
        1. Suggest the next 3 crops (Season 1, Season 2, Season 3).
        2. Ensure Nitrogen fixing (Legumes) are rotated with Heavy Feeders (Maize/Tobacco) and Light Feeders (Roots).
        3. Consider pest cycles common in Malawi (e.g. Striga, Armyworm).
        4. Output JSON.
        ${languageInstruction}
    `;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    intro: { type: Type.STRING, description: "Brief advice about the soil and current rotation status." },
                    plan: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                season: { type: Type.STRING, description: "e.g. Next Rainy Season, Winter Season" },
                                crop: { type: Type.STRING, description: "Suggested crop name" },
                                reason: { type: Type.STRING, description: "Why this crop? (e.g. Nitrogen fixing)" },
                                benefits: { type: Type.STRING, description: "Specific benefit for the soil/yield" }
                            }
                        }
                    }
                }
            }
        }
    });

    if (!response.text) throw new Error("No response from AI");

    try {
        let cleanText = response.text.trim();
        if (cleanText.startsWith('```json')) {
            cleanText = cleanText.replace(/^```json/, '').replace(/```$/, '');
        } else if (cleanText.startsWith('```')) {
            cleanText = cleanText.replace(/^```/, '').replace(/```$/, '');
        }
        return JSON.parse(cleanText);
    } catch (e) {
        console.error("Failed to parse rotation plan", response.text);
        throw new Error("Failed to generate plan.");
    }
}