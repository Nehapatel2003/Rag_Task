// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY
// });

// const answerGeneration = async (question, context) => {
//     try {
//         const response = await ai.models.generateContent({
//             model: "gemini-3.5-flash-lite",
//             contents: `Answer the question using only the given context.
//                 If the answer is not available in the context,
//                 say "The answer is not available in the uploaded documents."
//                 Context:${context}
//                 Question:${question} `
//         });
//         return response.text;
//     } catch (error) {
//         console.log("Answer Generation Error:", error.message);
//         throw error;
//     }
// };

// module.exports = answerGeneration;



const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const answerGeneration = async (question, context) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `You are an AI assistant.
                Answer the user's question using only the provided context.
                Instructions:
                1. Give the answer in numbered points.
                2. Use simple and clear sentences.
                3. Add source references like [Source 1] after each answer point.
                4. Use only source numbers provided in the context.
                5. If the answer is not available in the context, say:
                   "The answer is not available in the uploaded documents."
                6. Do not create fake information or source references.
                User Question:
                ${question}
                Document Context:
                ${context}`
        });
        return response.text;
    } catch (error) {
        console.log("Answer Generation Error:", error.message);
        throw error;
    }
};

module.exports = answerGeneration;