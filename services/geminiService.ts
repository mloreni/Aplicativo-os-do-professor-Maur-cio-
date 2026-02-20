
import { GoogleGenAI, Type } from "@google/genai";

// Lazy initialization to prevent crashes if API key is missing
let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will not work.");
      return null;
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

export const getAITechnicalAdvice = async (equipment: string, problem: string) => {
  try {
    const ai = getAI();
    if (!ai) return null;

    // Using gemini-3-pro-preview for complex reasoning tasks (technical analysis)
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Você é um assistente técnico especialista. O aluno está criando um orçamento para o equipamento: "${equipment}" com o seguinte problema: "${problem}". Forneça um relatório técnico profissional curto (3-4 frases) descrevendo os possíveis procedimentos e uma lista sugerida de peças/serviços comuns para este caso.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            report: { type: Type.STRING, description: 'Relatório técnico profissional' },
            suggestedItems: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING },
                  avgPrice: { type: Type.NUMBER }
                }
              }
            }
          },
          required: ['report', 'suggestedItems']
        }
      }
    });

    // Access .text property directly and trim as per guidelines
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
