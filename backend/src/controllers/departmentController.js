const Department = require("../models/department");

// Add Department
const addDepartmentController = async (req, res) => {
    try {
        const { departmentName } = req.body;
        if (!departmentName) return res.status(400).json({message: "Department name is required"});
        const existingDepartment = await Department.findOne({departmentName: departmentName.trim(),organizationId: req.user.organizationId});
        if (existingDepartment) return res.status(400).json({message: "Department already exists"});
        const department = await Department.create({departmentName: departmentName.trim(),organizationId: req.user.organizationId});
        return res.status(201).json({message: "Department created successfully",department});
    } catch (error) {
        return res.status(500).json({message: "Failed to create department",error: error.message});
    }
};

// Get All Departments
const getAllDepartmentsController = async (req, res) => {
    try {
        const departments = await Department.find({organizationId: req.user.organizationId});
        return res.status(200).json({message: "Departments fetched successfully",departments});
    } catch (error) {
        return res.status(500).json({message: "Failed to fetch departments",error: error.message});
    }
};

module.exports = {addDepartmentController,getAllDepartmentsController};