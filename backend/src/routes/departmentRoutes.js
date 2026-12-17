const express = require('express');
const departmentRouter = express.Router();

const {addDepartmentController,getAllDepartmentsController} = require("../controllers/departmentController");
const {cookieToken,roleMiddleware} = require("../middleware/authMiddleware");

departmentRouter.post("/api/departments",cookieToken,roleMiddleware(["Organization Admin"]),addDepartmentController);
departmentRouter.get("/api/departments",cookieToken,roleMiddleware(["Organization Admin"]),getAllDepartmentsController)

module.exports =  departmentRouter;