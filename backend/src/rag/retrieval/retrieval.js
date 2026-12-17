const vectorSearch = require("./vectorSearch");
const DocumentChunk = require("../../models/documentChunk");

const retrieveContext = async (queryEmbedding, organizationId, knowledgeBaseId) => {
    try {
        // Get relevant chunks from MongoDB
        const results = await vectorSearch(queryEmbedding,organizationId,knowledgeBaseId);
        if (!results || results.length === 0) return {results: [],context: "" };
        // Get original document names
        await DocumentChunk.populate(results, {path: "documentId",select: "originalName"});
        let context = "";
        // Add source details to every chunk
        const updatedResults = results.map((chunk, index) => {
            const sourceNumber = index + 1;
            const documentName = chunk.documentId ? chunk.documentId.originalName : "Unknown Document";

            context += ` [Source ${sourceNumber}] Document: ${documentName} 
                Page: ${chunk.pageNumber || "Not available"} Content: ${chunk.content} `;

            return {source: sourceNumber,document: documentName,pageNumber: chunk.pageNumber,documentId: chunk.documentId?._id 
                || chunk.documentId,chunkIndex: chunk.chunkIndex,content: chunk.content,score: chunk.score};
        });
        return {results: updatedResults,context: context};
    } catch (error) {
        console.log("Retrieval Error:", error.message);
        throw error;
    }
};

module.exports = retrieveContext;