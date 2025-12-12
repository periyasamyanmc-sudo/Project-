import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, StrengthLevel } from "../types";

// Initialize the Gemini API client
// Note: In a production environment, you should never send real passwords to an LLM. 
// This is for demonstration/educational purposes or checking non-sensitive strings.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema: Schema = {
  type: Type.OBJECT,
  properties: {
    strength: {
      type: Type.STRING,
      enum: ["Weak", "Medium", "Strong"],
      description: "The overall strength rating of the password."
    },
    explanation: {
      type: Type.STRING,
      description: "A concise explanation of why the password received this rating based on the rules."
    },
    suggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: "A list of actionable improvements."
    },
    score: {
      type: Type.INTEGER,
      description: "A numerical score from 0 to 100 representing the strength."
    }
  },
  required: ["strength", "explanation", "suggestions", "score"]
};

export const analyzePasswordWithGemini = async (password: string): Promise<AnalysisResult> => {
  try {
    const prompt = `
      Act as a strict Password Strength Analyzer.
      Analyze the following password string provided by the user.

      Password to analyze: "${password}"

      Rules for evaluation:
      1. Length >= 8 characters
      2. Contains uppercase letters
      3. Contains lowercase letters
      4. Contains numbers
      5. Contains special symbols (@#$%^&*()_+-=!?)

      Based on these rules, rate it as Weak, Medium, or Strong.
      - Weak: Fails multiple rules or is very short/common.
      - Medium: Meets most rules but might lack length or variety.
      - Strong: Meets all rules and is sufficient length.

      Provide a clear explanation and specific suggestions for improvement.
      Return the result in JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.3, // Lower temperature for more deterministic analysis
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(text) as AnalysisResult;
    return result;
  } catch (error) {
    console.error("Error analyzing password:", error);
    // Fallback in case of API error
    return {
      strength: StrengthLevel.WEAK,
      explanation: "Unable to reach the AI analysis service. Please check your connection or API key.",
      suggestions: ["Try again later."],
      score: 0
    };
  }
};