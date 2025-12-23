
import { GoogleGenAI, Type } from "@google/genai";
import { RiskLevel, ScamResult } from "../types";

export async function checkUrlSafetyAI(url: string): Promise<ScamResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the safety of this URL: "${url}". Determine if it is a phishing, scam, or banking fraud link.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER, description: "A score from 0 to 100" },
            category: { type: Type.STRING },
            details: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of reasons for this score (domain age, reputation, redirection patterns)"
            },
            level: { type: Type.STRING, description: "SAFE, WARNING, or DANGER" }
          },
          required: ["riskScore", "category", "details", "level"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    return {
      url,
      riskScore: result.riskScore || 0,
      category: result.category || "General",
      details: result.details || ["Unable to verify details"],
      level: (result.level as RiskLevel) || RiskLevel.SAFE,
      timestamp: Date.now()
    };
  } catch (error) {
    console.error("AI Analysis failed", error);
    // Fallback if AI fails or key is missing
    return {
      url,
      riskScore: 50,
      category: "Analysis Failed",
      details: ["Check your internet connection or API key."],
      level: RiskLevel.WARNING,
      timestamp: Date.now()
    };
  }
}
