import { GoogleGenerativeAI } from "@google/generative-ai";

console.log("Gemini Key:", process.env.REACT_APP_GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(
  process.env.REACT_APP_GEMINI_API_KEY
);

export const generateExpenseAdvice = async (transactions) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an expert financial advisor.

Analyze these expense transactions:

${JSON.stringify(transactions)}

Provide response in this format:

📊 Spending Summary
• Point 1
• Point 2

💰 Saving Suggestions
• Point 1
• Point 2

🎯 Financial Advice
• Point 1
• Point 2

Keep it professional and concise.

Keep response simple and under 150 words.
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.log("Gemini Error:", error);
    return "Unable to generate AI advice.";
  }
};