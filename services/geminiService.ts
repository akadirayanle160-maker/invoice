
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const lineItemsSchema = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      description: "A list of line items for the invoice.",
      items: {
        type: Type.OBJECT,
        properties: {
          description: {
            type: Type.STRING,
            description: "Description of the service or product. Should be concise and professional."
          },
          quantity: {
            type: Type.NUMBER,
            description: "The quantity of the item. Default to 1 if not easily divisible."
          },
          price: {
            type: Type.NUMBER,
            description: "The unit price of the item. Should be a reasonable market rate."
          }
        },
        required: ["description", "quantity", "price"]
      }
    }
  },
  required: ["items"]
};

export const generateLineItems = async (description: string): Promise<{ description: string; quantity: number; price: number }[]> => {
  try {
    const prompt = `Based on the following description of work, generate a list of professional, itemized line items for an invoice. Break down the work into logical components.

Work Description: "${description}"

Provide the response as a structured JSON object.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: lineItemsSchema,
      },
    });
    
    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);

    if (parsed && Array.isArray(parsed.items)) {
      return parsed.items;
    } else {
      throw new Error("AI response did not contain a valid 'items' array.");
    }
  } catch (error) {
    console.error("Error generating line items:", error);
    throw new Error("Failed to generate line items from AI. Please try again.");
  }
};


export const generatePaymentTerms = async (): Promise<string> => {
    try {
        const prompt = "Generate a standard, professional payment terms and conditions statement for an invoice. It should mention a 30-day payment period and a polite thank you. Keep it concise, around 2-3 sentences.";
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return response.text.trim();

    } catch (error) {
        console.error("Error generating payment terms:", error);
        throw new Error("Failed to generate payment terms from AI. Please try again.");
    }
};
