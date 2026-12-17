const User = require("../models/user");
const bcrypt = require("bcrypt");

// Add Employee
const addUserController = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }
        if (!["Knowledge Manager", "Employee"].includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            organizationId: req.user.organizationId
        });

        return res.status(201).json({
            message: "User added successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add user",
            error: error.message
        });
    }
};


// Get Organization Employees
const getAllUsersController = async (req, res) => {
    try {
        const users = await User.find({
            organizationId: req.user.organizationId
        }).select("-password -refreshToken -resetPasswordToken -resetPasswordExpires");

        return res.status(200).json({
            message: "Users fetched successfully",
            users
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch users",
            error: error.message
        });
    }
};


// Update User
const updateUserController = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role, status } = req.body;

        if (role && !["Knowledge Manager", "Employee"].includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        const user = await User.findOneAndUpdate(
            {
                _id: id,
                organizationId: req.user.organizationId
            },
            {
                name,
                email,
                role,
                status
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password -refreshToken -resetPasswordToken -resetPasswordExpires");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update user",
            error: error.message
        });
    }
};


// Delete User
const deleteUserController = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findOneAndDelete({
            _id: id,
            organizationId: req.user.organizationId
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete user",
            error: error.message
        });
    }
};


module.exports = {
    addUserController,
    getAllUsersController,
    updateUserController,
    deleteUserController
};