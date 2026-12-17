const User = require("../models/user");
const Organization = require("../models/organization");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER USER
const registerUserController = async (req, res) => {
    try {
        const { name, email, password, organizationName } = req.body;

        // Check required fields
        if (!name || !email || !password || !organizationName) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Create organization
        const organization = await Organization.create({
            organizationName
        });

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create first organization admin
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            organizationId: organization._id,
            role: "Organization Admin"
        });

        return res.status(201).json({
            message: "Organization registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};


// LOGIN USER
const loginUserController = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({message: "Email and password are required"});
        }
        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate access token
        const accessToken = jwt.sign(
            {
                userId: user._id,
                role: user.role,
                organizationId: user.organizationId
            },
            process.env.JWT_KEY,
            { expiresIn: "15m" }
        );

        // Generate refresh token
        const refreshToken = jwt.sign(
            {
                userId: user._id
            },
            process.env.REFRESH_TOKEN_KEY,
            { expiresIn: "7d" }
        );

        // Save refresh token
        user.refreshToken = refreshToken;
        await user.save();

        // Set cookies
        res.cookie("token", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

const meController = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
            .select("-password -refreshToken -resetPasswordToken -resetPasswordExpires");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch user",
            error: error.message
        });
    }
};

const logoutController = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {
            try {
                const decoded = jwt.verify(
                    refreshToken,
                    process.env.REFRESH_TOKEN_KEY
                );

                await User.findByIdAndUpdate(decoded.userId, {
                    refreshToken: null
                });

            } catch (error) {
                console.log("Refresh token already expired or invalid");
            }
        }

        res.clearCookie("token");
        res.clearCookie("refreshToken");

        return res.status(200).json({
            message: "Logout successful"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Logout failed",
            error: error.message
        });
    }
};

const refreshTokenController = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                message: "Refresh token is required"
            });
        }

        // Verify refresh token
        const decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_KEY
        );

        // Find user
        const user = await User.findById(decoded.userId);

        if (!user || user.refreshToken !== refreshToken) {
            return res.status(401).json({
                message: "Invalid refresh token"
            });
        }

        // Generate new access token
        const newAccessToken = jwt.sign(
            {
                userId: user._id,
                role: user.role,
                organizationId: user.organizationId
            },
            process.env.JWT_KEY,
            { expiresIn: "15m" }
        );

        // Set new access token cookie
        res.cookie("token", newAccessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        });

        return res.status(200).json({
            message: "Access token refreshed successfully"
        });

    } catch (error) {
        return res.status(401).json({
            message: "Refresh token expired or invalid"
        });
    }
};

const forgotPasswordController = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Hash token before storing in database
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        // Create reset link
        const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        // Email transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });

        // Send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: "Password Reset Request",
            html: `
                <h2>Password Reset</h2>
                <p>Click the link below to reset your password.</p>
                <a href="${resetLink}">Reset Password</a>
                <p>This link expires in 15 minutes.</p>
            `
        });

        return res.status(200).json({
            message: "Password reset link sent to your email"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to send reset email",
            error: error.message
        });
    }
};

const resetPasswordController = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: "New password is required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        // Hash the received token
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // Find user with valid, non-expired token
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired reset token"
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;

        // Clear reset token
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;

        // Invalidate existing refresh token
        user.refreshToken = null;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully. Please login again."
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to reset password",
            error: error.message
        });
    }
};

module.exports = {
    registerUserController,
    loginUserController,
    meController,
    logoutController,
    refreshTokenController,
    forgotPasswordController,
    resetPasswordController,
    
};