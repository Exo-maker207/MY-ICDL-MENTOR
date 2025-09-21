import { GoogleGenAI, Type } from "@google/genai";
import type { QuizQuestion } from '../types';
import type { Language } from "../App";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: {
          type: Type.STRING,
          description: "The quiz question."
        },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "An array of 4 possible answers."
        },
        correctAnswer: {
          type: Type.STRING,
          description: "The exact string of the correct answer from the options array."
        },
        explanation: {
          type: Type.STRING,
          description: "A brief explanation of why the correct answer is right."
        }
      },
      required: ["question", "options", "correctAnswer", "explanation"],
    }
};

export async function generateQuiz(topic: string, notes: string, language: Language): Promise<QuizQuestion[]> {
  try {
    const languageMap = {
        en: 'English',
        fr: 'French',
        ar: 'Arabic'
    };
    const languageName = languageMap[language];

    const prompt = `For the ICDL topic "${topic}", create a multiple-choice quiz in ${languageName} with 15 questions based on the following notes. Each question must have 4 options. The entire output, including questions, options, correct answers, and explanations, must be in ${languageName}. Ensure the options are relevant and plausible distractors. Provide the question, the array of 4 options, the correct answer, and a brief explanation for the answer.\n\n---\n\n${notes}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
      },
    });

    const jsonText = response.text.trim();
    const quizData = JSON.parse(jsonText);
    
    if (!Array.isArray(quizData)) {
        throw new Error("AI returned data in an unexpected format.");
    }

    // Basic validation
    return quizData.filter(q => q.question && Array.isArray(q.options) && q.correctAnswer && q.options.length === 4);

  } catch (error) {
    console.error("Error generating quiz:", error);
    if(error instanceof SyntaxError){
        throw new Error("Failed to parse the quiz data from the AI. The response was not valid JSON.");
    }
    throw new Error("Failed to generate quiz. The AI might be busy, or the notes might be too complex. Please try again.");
  }
}
