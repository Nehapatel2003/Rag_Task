const express = require("express");
const knowledgeBaseRouter = express.Router();

const {
    createKnowledgeBaseController,
    getAllKnowledgeBasesController,
    deleteKnowledgeBaseController
} = require("../controllers/knowledgeBaseController");

const {cookieToken,roleMiddleware} = require("../middleware/authMiddleware");

knowledgeBaseRouter.post("/api/knowledge-bases",cookieToken,roleMiddleware(["Organization Admin"]),createKnowledgeBaseController);
knowledgeBaseRouter.get("/api/knowledge-bases",cookieToken,roleMiddleware(["Organization Admin"]),getAllKnowledgeBasesController);
knowledgeBaseRouter.delete("/api/knowledge-bases/:id",cookieToken,roleMiddleware(["Organization Admin"]),deleteKnowledgeBaseController);

module.exports = knowledgeBaseRouter;