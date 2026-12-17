const express = require("express");
const queryRouter = express.Router();

const { askQuestionController } = require("../controllers/queryController");

const { cookieToken, roleMiddleware } = require("../middleware/authMiddleware");

// Ask a question
queryRouter.post("/api/query",cookieToken,roleMiddleware(["Organization Admin", "Knowledge Manager", "Employee"]),askQuestionController);

module.exports = queryRouter;
