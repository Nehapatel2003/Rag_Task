const generateEmbedding = require("./embeddings/embeddingGeneration");
const retrieveContext = require("./retrieval/retrieval");
const answerGeneration = require("./generation/answerGeneration");
const knowledgeBaseRouting = require("./routing/knowledgeBaseRouting");

const ragPipeline = async (question, organizationId) => {
    try {
        // Step 1: Find the relevant Knowledge Base
        const selectedKB = await knowledgeBaseRouting(question,organizationId);
        // console.log("Selected Knowledge Base:", selectedKB);

        if (!selectedKB) return {answer: "No relevant Knowledge Base found for your question.",sources: [] };
        // Step 2: Generate question embedding
        const queryEmbedding = await generateEmbedding(question);
        // console.log("Question Embedding Length:", queryEmbedding.length);

        // Step 3: Retrieve relevant document chunks
        const retrievalResult = await retrieveContext(queryEmbedding,organizationId,selectedKB._id);
        // console.log("Retrieved Chunks:", retrievalResult.results.length);
        // console.log("Retrieved Context:", retrievalResult.context);

        if (!retrievalResult.context) return {answer: "No relevant information found in the uploaded documents.",sources: [] };

        // Step 4: Generate answer using Gemini
        const answer = await answerGeneration(question,retrievalResult.context);

        // Step 5: Return answer and sources
        return {answer: answer,knowledgeBase: selectedKB.knowledgeBaseName,sources: retrievalResult.results};
    } catch (error) {
        console.log("RAG Pipeline Error:", error.message);
        throw error;

    }
};

module.exports = ragPipeline;