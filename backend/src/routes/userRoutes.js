const express = require("express");
const userRouter = express.Router();

const {addUserController,
    getAllUsersController,
    updateUserController,
    deleteUserController} = require("../controllers/userController");

const {cookieToken,roleMiddleware} = require("../middleware/authMiddleware");

// Add Employee / Knowledge Manager
userRouter.post("/api/users",cookieToken,roleMiddleware(["Organization Admin"]),addUserController);
userRouter.get("/api/users",cookieToken,roleMiddleware(["Organization Admin"]),getAllUsersController);
userRouter.put("/api/users/:id",cookieToken,roleMiddleware(["Organization Admin"]),updateUserController);
userRouter.delete("/api/users/:id",cookieToken,roleMiddleware(["Organization Admin"]),deleteUserController);

module.exports = userRouter;