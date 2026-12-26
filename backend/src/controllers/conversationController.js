const Conversation = require("../models/conversationModel");
const Message = require("../models/messageModel");

// 1. Get all conversations
const getConversationsController = async (req, res) => {
    try {

        const conversations = await Conversation.find({
            userId: req.user.userId,
            organizationId: req.user.organizationId
        }).sort({ updatedAt: -1 });

        return res.status(200).json({
            message: "Conversations fetched successfully",
            conversations
        });

    } catch (error) {

        console.log("Get Conversations Error:", error.message);

        return res.status(500).json({
            message: "Failed to get conversations"
        });

    }
};


// 2. Get messages of a conversation
const getConversationMessagesController = async (req, res) => {
    try {

        const { conversationId } = req.params;

        const conversation = await Conversation.findOne({
            _id: conversationId,
            userId: req.user.userId,
            organizationId: req.user.organizationId
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        const messages = await Message.find({
            conversationId: conversationId
        }).sort({ createdAt: 1 });

        return res.status(200).json({
            message: "Messages fetched successfully",
            messages
        });

    } catch (error) {

        console.log("Get Messages Error:", error.message);

        return res.status(500).json({
            message: "Failed to get messages"
        });

    }
};


// 3. Rename conversation
const renameConversationController = async (req, res) => {
    try {

        const { conversationId } = req.params;
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Please enter conversation title"
            });
        }

        const conversation = await Conversation.findOneAndUpdate(
            {
                _id: conversationId,
                userId: req.user.userId,
                organizationId: req.user.organizationId
            },
            {
                title: title.trim()
            },
            {
                new: true
            }
        );

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        return res.status(200).json({
            message: "Conversation renamed successfully",
            conversation
        });

    } catch (error) {

        console.log("Rename Conversation Error:", error.message);

        return res.status(500).json({
            message: "Failed to rename conversation"
        });

    }
};


// 4. Delete conversation
const deleteConversationController = async (req, res) => {
    try {

        const { conversationId } = req.params;

        const conversation = await Conversation.findOneAndDelete({
            _id: conversationId,
            userId: req.user.userId,
            organizationId: req.user.organizationId
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        // Delete all messages of this conversation
        await Message.deleteMany({
            conversationId: conversationId
        });

        return res.status(200).json({
            message: "Conversation deleted successfully"
        });

    } catch (error) {

        console.log("Delete Conversation Error:", error.message);

        return res.status(500).json({
            message: "Failed to delete conversation"
        });

    }
};


module.exports = {
    getConversationsController,
    getConversationMessagesController,
    renameConversationController,
    deleteConversationController
};