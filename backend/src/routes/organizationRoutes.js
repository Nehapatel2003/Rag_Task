const express = require("express");
const organizationRouter = express.Router();

const  {getAllOrganizationsController,getMyOrganizationController,getOrganizationByIdController,updateMyOrganizationController} = require("../controllers/organizationController");

const {cookieToken,roleMiddleware} = require("../middleware/authMiddleware");


// Super Admin: Get all organizations
organizationRouter.get("/api/organizations",cookieToken,roleMiddleware(["Super Admin"]),getAllOrganizationsController);

// Super Admin: Get organization by ID
organizationRouter.get("/api/organizations/:id",cookieToken,roleMiddleware(["Super Admin"]),getOrganizationByIdController);

// Organization Admin: Update own organization
organizationRouter.put("/api/organizations/:id",cookieToken,roleMiddleware(["Organization Admin"]),updateMyOrganizationController);

// current organization details
organizationRouter.get("/api/organization/:id",cookieToken,roleMiddleware(["Super Admin","Organization Admin"]),getMyOrganizationController)

module.exports = organizationRouter;    
 