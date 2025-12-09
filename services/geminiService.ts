import { GoogleGenAI, Type } from "@google/genai";
import { Priority } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeComplaint = async (description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following hostel complaint description and extract the category (e.g., Electrical, Plumbing, Furniture, Hygiene, Internet, Other), priority (Low, Medium, High, Critical), and a short 5-word title.
      
      Complaint: "${description}"
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            priority: { type: Type.STRING, enum: [Priority.Low, Priority.Medium, Priority.High, Priority.Critical] },
            title: { type: Type.STRING },
            aiSummary: { type: Type.STRING, description: "A helpful tip or automated response for the student based on the problem." }
          },
          required: ["category", "priority", "title", "aiSummary"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Analysis Failed", error);
    // Fallback if AI fails
    return {
      category: 'Uncategorized',
      priority: Priority.Low,
      title: 'New Complaint',
      aiSummary: 'We have received your complaint.'
    };
  }
};

export const generateMessFeedbackAnalysis = async (ratings: number[], comments: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a Hostel Mess Manager. Analyze these student feedbacks and ratings (1-5 scale) for today's food.
      
      Ratings: ${ratings.join(', ')}
      Comments: ${comments.join(' | ')}
      
      Provide a constructive summary for the chef and 1 specific suggestion for improvement.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            suggestion: { type: Type.STRING },
            overallSentiment: { type: Type.STRING, enum: ["Positive", "Neutral", "Negative"] }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Mess Analysis Failed", error);
    return null;
  }
};