const ragPipeline = require("../rag/ragPipeline");

const askQuestionController = async (req, res) => {

    try {

        // Get question from frontend
        const { question } = req.body;

        // Check question
        if (!question) {
            return res.status(400).json({
                message: "Please enter your question"
            });
        }

        // Get organization ID from logged-in user
        const organizationId = req.user.organizationId;

        // Run RAG pipeline
        const result = await ragPipeline(
            question,
            organizationId
        );

        // Send answer to frontend
        return res.status(200).json({
            message: "Answer generated successfully",
            answer: result.answer,
            knowledgeBase: result.knowledgeBase,
            sources: result.sources
        });

    } catch (error) {

        console.log("Ask Question Error:", error.message);

        return res.status(500).json({
            message: "Failed to generate answer",
            error: error.message
        });

    }
};

module.exports = { askQuestionController };