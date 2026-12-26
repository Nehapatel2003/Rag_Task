const express = require("express");
const conversationRouter = express.Router();

const {
    getConversationsController,
    getConversationMessagesController,
    renameConversationController,
    deleteConversationController
} = require("../controllers/conversationController");

const {
    cookieToken,
    roleMiddleware
} = require("../middleware/authMiddleware");


// Get all conversations
conversationRouter.get(
    "/api/conversations",
    cookieToken,
    roleMiddleware(["Organization Admin", "Knowledge Manager", "Employee"]),
    getConversationsController
);


// Get messages of a conversation
conversationRouter.get(
    "/api/conversations/:conversationId/messages",
    cookieToken,
    roleMiddleware(["Organization Admin", "Knowledge Manager", "Employee"]),
    getConversationMessagesController
);


// Rename conversation
conversationRouter.put(
    "/api/conversations/:conversationId/rename",
    cookieToken,
    roleMiddleware(["Organization Admin", "Knowledge Manager", "Employee"]),
    renameConversationController
);


// Delete conversation
conversationRouter.delete(
    "/api/conversations/:conversationId",
    cookieToken,
    roleMiddleware(["Organization Admin", "Knowledge Manager", "Employee"]),
    deleteConversationController
);


module.exports = conversationRouter;