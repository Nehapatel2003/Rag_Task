const { GoogleGenAI } = require("@google/genai");
const KnowledgeBase = require("../../models/knowledgeBase");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const knowledgeBaseRouting = async (question, organizationId) => {
    try {
        // Get all Knowledge Bases of the organization
        const knowledgeBases = await KnowledgeBase.find({organizationId: organizationId});
        if (knowledgeBases.length === 0) return null;
        // Prepare Knowledge Base details
        let kbDetails = "";
        knowledgeBases.forEach((kb) => {
            kbDetails += `ID: ${kb._id} Name: ${kb.knowledgeBaseName} Description: ${kb.description} `;
        });

        // Ask Gemini to select the relevant Knowledge Base
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Select the most relevant Knowledge Base for this question.
                Available Knowledge Bases: ${kbDetails}
                User Question: ${question}
                Return only the exact Knowledge Base ID.
                If no Knowledge Base is relevant, return NONE. `
        });
        // Get selected Knowledge Base ID
        const selectedId = response.text.trim();
        // Check whether Gemini returned a valid ID
        if (selectedId === "NONE") return null;
        const selectedKnowledgeBase = knowledgeBases.find(
            (kb) => kb._id.toString() === selectedId
        );
        return selectedKnowledgeBase || null;
    } catch (error) {
        console.log("Knowledge Base Routing Error:", error.message);
        throw error;
    }
};

module.exports = knowledgeBaseRouting;