const KnowledgeBase = require("../models/knowledgeBase");

// Create Knowledge Base
const createKnowledgeBaseController = async (req, res) => {
    try {
        const { knowledgeBaseName, description } = req.body;

        if (!knowledgeBaseName) {
            return res.status(400).json({
                message: "Knowledge Base name is required"
            });
        }

        // Check duplicate name in same organization
        const existingKnowledgeBase = await KnowledgeBase.findOne({
            knowledgeBaseName,
            organizationId: req.user.organizationId
        });

        if (existingKnowledgeBase) {
            return res.status(400).json({
                message: "Knowledge Base already exists"
            });
        }

        const knowledgeBase = await KnowledgeBase.create({
            knowledgeBaseName,
            description,
            organizationId: req.user.organizationId
        });

        return res.status(201).json({
            message: "Knowledge Base created successfully",
            knowledgeBase
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create Knowledge Base",
            error: error.message
        });
    }
};


// Get All Knowledge Bases
const getAllKnowledgeBasesController = async (req, res) => {
    try {
        const knowledgeBases = await KnowledgeBase.find({
            organizationId: req.user.organizationId
        });

        return res.status(200).json({
            message: "Knowledge Bases fetched successfully",
            knowledgeBases
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch Knowledge Bases",
            error: error.message
        });
    }
};


// Delete Knowledge Base
const deleteKnowledgeBaseController = async (req, res) => {
    try {
        const { id } = req.params;

        const knowledgeBase = await KnowledgeBase.findOneAndDelete({
            _id: id,
            organizationId: req.user.organizationId
        });

        if (!knowledgeBase) {
            return res.status(404).json({
                message: "Knowledge Base not found"
            });
        }

        return res.status(200).json({
            message: "Knowledge Base deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete Knowledge Base",
            error: error.message
        });
    }
};


module.exports = {
    createKnowledgeBaseController,
    getAllKnowledgeBasesController,
    deleteKnowledgeBaseController
};