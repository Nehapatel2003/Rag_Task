const User = require("../models/user");
const KnowledgeBase = require("../models/knowledgeBase");
const Department = require("../models/department");

// Get Organization Usage Analytics
const getOrganizationAnalyticsController = async (req, res) => {
    try {
        const organizationId = req.user.organizationId;
        const totalUsers = await User.countDocuments({organizationId: organizationId});
        const totalEmployees = await User.countDocuments({
            organizationId: organizationId,
            role: "Employee"
        });
        const totalKnowledgeBases = await KnowledgeBase.countDocuments({organizationId: organizationId});
        const totalDepartments = await Department.countDocuments({organizationId: organizationId});
        return res.status(200).json({message: "Organization analytics fetched successfully",
            analytics: {totalUsers,totalEmployees,totalKnowledgeBases,totalDepartments} 
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch organization analytics",
            error: error.message
        });
    }
};

module.exports = {
    getOrganizationAnalyticsController
};