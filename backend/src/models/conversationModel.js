const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({

    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    title: {
        type: String,
        default: "New Chat"
    }

}, {
    timestamps: true
});

const Conversation = mongoose.model("Conversation",conversationSchema);

module.exports = Conversation;