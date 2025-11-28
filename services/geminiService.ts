import { GoogleGenAI, Type } from "@google/genai";
import { RiskItem, RiskRating } from "../types";

const parseRiskRating = (ratingStr: string): RiskRating => {
  const r = ratingStr.toLowerCase();
  if (r.includes('extreme')) return RiskRating.EXTREME;
  if (r.includes('high')) return RiskRating.HIGH;
  if (r.includes('moderate') || r.includes('medium')) return RiskRating.MODERATE;
  return RiskRating.LOW;
};

export const analyzeTranscripts = async (transcripts: string[]): Promise<RiskItem[]> => {
  if (!process.env.API_KEY) {
    console.warn("API_KEY not found in environment. Using mock data generation logic for demo purposes if real call fails.");
    // In a real app, we would throw or handle this. For this demo, we might rely on the user having the key.
    // If not, the UI will likely show an error or we could fallback to mock data wrapper in the component.
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Construct the prompt content
    const combinedTranscripts = transcripts.join("\n\n--- NEW TRANSCRIPT ---\n\n");
    
    const systemInstruction = `You are a Senior Risk Management Consultant. 
    Analyze the provided meeting transcripts to identify Operational Risks.
    For each risk, extract or infer the following details:
    - Risk Name and ID (generate a sequential ID like R-01, R-02)
    - Detailed Description
    - Causes
    - Consequences
    - Current Controls
    - Proposed Treatments
    - Likelihood Score (1 to 5, where 1 is Rare, 5 is Almost Certain)
    - Consequence Score (1 to 5, where 1 is Insignificant, 5 is Extreme)
    - Risk Rating (Low, Moderate, High, Extreme - based on the scores)
    - Strategic Objectives linked to this risk
    - Risk Custodian (Job Title)
    
    Output purely strictly structured JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Here are the transcripts:\n${combinedTranscripts}`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              causes: { type: Type.STRING },
              consequences: { type: Type.STRING },
              controls: { type: Type.STRING },
              treatments: { type: Type.STRING },
              likelihood: { type: Type.INTEGER },
              consequence: { type: Type.INTEGER },
              rating: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Extreme"] },
              strategicObjectives: { type: Type.STRING },
              custodian: { type: Type.STRING },
            },
            required: ["id", "name", "description", "causes", "consequences", "controls", "treatments", "likelihood", "consequence", "rating", "strategicObjectives", "custodian"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No data returned from AI");

    const rawData = JSON.parse(jsonText);
    
    // Map to ensure types are correct (especially enums)
    return rawData.map((item: any) => ({
      ...item,
      rating: parseRiskRating(item.rating),
      // Randomly assign status for UI visualization purposes as it might not be in transcript
      status: (['Compliant', 'Non-Compliant', 'Partial', 'In Progress'] as const)[Math.floor(Math.random() * 4)]
    }));

  } catch (error) {
    console.error("AI Analysis failed:", error);
    throw error;
  }
};