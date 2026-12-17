const mongoose = require("mongoose");

const knowledgeBaseSchema = new mongoose.Schema({
    knowledgeBaseName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("KnowledgeBase", knowledgeBaseSchema);