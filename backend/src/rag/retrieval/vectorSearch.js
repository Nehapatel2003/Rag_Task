const mongoose = require("mongoose");
const DocumentChunk = require("../../models/documentChunk");

const vectorSearch = async (queryEmbedding, organizationId, knowledgeBaseId) => {
    try {

        const result = await DocumentChunk.aggregate([
            {
                $vectorSearch: {
                    index: "vector_index",
                    path: "embedding",
                    queryVector: queryEmbedding,
                    numCandidates: 100,
                    limit: 5,

                    filter: {
                        $and: [
                            {
                                organizationId: {
                                    $eq: new mongoose.Types.ObjectId(organizationId)
                                }
                            },
                            {
                                knowledgeBaseId: {
                                    $eq: new mongoose.Types.ObjectId(knowledgeBaseId)
                                }
                            }
                        ]
                    }
                }
            },
            {
                $project: {
                    content: 1,
                    documentId: 1,
                    chunkIndex: 1,
                    score: {
                        $meta: "vectorSearchScore"
                    }
                }
            }
        ]);

        console.log("Retrieved Chunks:", result.length);

        return result;

    } catch (error) {
        console.log("Vector Search Error:", error.message);
        throw error;
    }
};

module.exports = vectorSearch;