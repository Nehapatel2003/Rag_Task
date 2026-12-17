const express = require('express');
const analyticsRouter = express.Router();

const {getOrganizationAnalyticsController} = require("../controllers/analyticsController");
const {cookieToken,roleMiddleware} = require('../middleware/authMiddleware');

analyticsRouter.get("/api/analytics",cookieToken,roleMiddleware(["Organization Admin"]),getOrganizationAnalyticsController);

module.exports = analyticsRouter;