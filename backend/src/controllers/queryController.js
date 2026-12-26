const ragPipeline = require("../rag/ragPipeline");

const Conversation = require("../models/conversationModel");
const Message = require("../models/messageModel");

const askQuestionController = async (req, res) => {

    try {

        const { question, conversationId } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                message: "Please enter your question"
            });
        }

        const organizationId = req.user.organizationId;
        const userId = req.user.userId;

        let conversation;

        // Check existing conversation
        if (conversationId) {

            conversation = await Conversation.findOne({
                _id: conversationId,
                userId: userId,
                organizationId: organizationId
            });

            if (!conversation) {
                return res.status(404).json({
                    message: "Conversation not found"
                });
            }

        } else {

            // Create new conversation
            conversation = await Conversation.create({
                userId: userId,
                organizationId: organizationId,
                title: question.substring(0, 40)
            });

        }

        // Save user question
        await Message.create({
            conversationId: conversation._id,
            role: "user",
            content: question
        });

        // Start response timer
        const startTime = Date.now();

        // Run existing RAG pipeline
        const result = await ragPipeline(
            question,
            organizationId
        );

        // Calculate response time
        const responseTime = Date.now() - startTime;

        // Save AI answer
        const assistantMessage = await Message.create({
            conversationId: conversation._id,
            role: "assistant",
            content: result.answer,
            sources: result.sources || [],
            responseTime: responseTime
        });

        // Update conversation time
        conversation.updatedAt = new Date();
        await conversation.save();

        return res.status(200).json({

            message: "Answer generated successfully",

            conversationId: conversation._id,

            answer: result.answer,

            knowledgeBase: result.knowledgeBase,

            sources: result.sources,

            responseTime: responseTime,

            messageId: assistantMessage._id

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