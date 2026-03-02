import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY || '';
    if (apiKey) {
      aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
};

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string,
  context?: string
): Promise<ChatMessage> => {
  const ai = getClient();
  
  if (!ai) {
    // Fallback if no API key is present (mock response for demo purposes if environment is missing key)
    return {
      id: Date.now().toString(),
      role: 'model',
      text: "I'm ready to help! Please ensure your API Key is set to connect to Gemini.",
      timestamp: new Date(),
    };
  }

  try {
    const model = "gemini-2.5-flash"; // Using 2.5 Flash as it supports tools/grounding well
    
    // Construct prompt with context
    let prompt = newMessage;
    if (context) {
      prompt = `Context: ${context}\n\nUser Query: ${newMessage}`;
    }

    // Prepare conversation history (excluding the current new message for now as we send it in contents)
    // Note: Simple stateless call for this demo, or we could build a ChatSession. 
    // For simplicity in this function, we'll treat it as a single turn with context, 
    // or we could format history. 
    // Let's use generateContent for a single turn with system instructions for simplicity in this demo structure.

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: "You are 'GeniusBot', an expert real estate AI assistant for PropGenius. You help users find properties, estimate prices, and understand neighborhoods in Dubai. Be professional, concise, and helpful. Use the Google Maps tool when users ask about locations, schools, hospitals, or amenities nearby.",
        tools: [{ googleMaps: {} }],
      }
    });

    const text = response.text || "I couldn't generate a response. Please try again.";
    
    // Extract grounding chunks for maps
    const mapLinks: Array<{ title: string; uri: string }> = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.maps) {
          mapLinks.push({
            title: chunk.maps.title || "View on Map",
            uri: chunk.maps.uri || "#"
          });
        }
      });
    }

    return {
      id: Date.now().toString(),
      role: 'model',
      text: text,
      timestamp: new Date(),
      groundingMetadata: mapLinks.length > 0 ? { mapLinks } : undefined
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      id: Date.now().toString(),
      role: 'model',
      text: "I'm having trouble connecting to the real estate database right now. Please try again later.",
      timestamp: new Date(),
    };
  }
};
