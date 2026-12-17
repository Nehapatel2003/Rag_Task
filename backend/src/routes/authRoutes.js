const express = require("express");
const authRouter = express.Router();

const {cookieToken,roleMiddleware} = require('../middleware/authMiddleware')
const {registerUserController,loginUserController,meController,logoutController,refreshTokenController,forgotPasswordController,resetPasswordController} = require('../controllers/authController')

// Organization registration, login user
authRouter.post("/register", registerUserController);
authRouter.post("/login", loginUserController)
authRouter.get("/me", cookieToken, meController);
authRouter.post("/refresh-token", refreshTokenController);
authRouter.post("/logout", logoutController)
authRouter.post("/forgot-password", forgotPasswordController);
authRouter.post("/reset-password/:token", resetPasswordController);

module.exports = authRouter;
