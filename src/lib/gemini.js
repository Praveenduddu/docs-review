import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function generateReview(processedFile) {
    if (!API_KEY) {
        throw new Error("Gemini API Key is missing");
    }

    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    let prompt = "Please review this document and provide a detailed report. Summarize the key points, identify any potential issues or areas for improvement, and give an overall assessment.";
    let parts = [];

    if (processedFile.type === 'pdf') {
        parts = [
            { text: prompt },
            {
                inlineData: {
                    mimeType: processedFile.mimeType,
                    data: processedFile.content
                }
            }
        ];
    } else {
        // For text based (DOCX, PPTX)
        parts = [
            { text: prompt },
            { text: `\n\nDocument Content:\n${processedFile.content}` }
        ];
    }

    const result = await model.generateContent(parts);
    const response = await result.response;
    return response.text();
}
