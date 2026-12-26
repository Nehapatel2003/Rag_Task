const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({

    conversationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conversation",
        required: true
    },

    role: {
        type: String,
        enum: ["user", "assistant"],
        required: true
    },

    content: {
        type: String,
        required: true
    },

    sources: {
        type: Array,
        default: []
    },

    tokenUsage: {
        promptTokens: {
            type: Number,
            default: 0
        },
        completionTokens: {
            type: Number,
            default: 0
        },
        totalTokens: {
            type: Number,
            default: 0
        }
    },

    responseTime: {
        type: Number,
        default: 0
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

const Message = mongoose.model("Message", messageSchema);

module.exports = Message;