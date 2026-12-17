const Organization = require("../models/organization");

// Get all organizations (Super Admin)
const getAllOrganizationsController = async (req, res) => {
    try {
        const organizations = await Organization.find();

        return res.status(200).json({
            message: "Organizations fetched successfully",
            organizations
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch organizations",
            error: error.message
        });
    }
};


// Get logged-in user's organization
const getMyOrganizationController = async (req, res) => {
    try {
        const organization = await Organization.findById(
            req.user.organizationId
        );

        if (!organization) {
            return res.status(404).json({
                message: "Organization not found"
            });
        }

        return res.status(200).json({
            message: "Organization fetched successfully",
            organization
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch organization",
            error: error.message
        });
    }
};


// Get organization by ID (Super Admin)
const getOrganizationByIdController = async (req, res) => {
    try {
        const { id } = req.params;

        const organization = await Organization.findById(id);

        if (!organization) {
            return res.status(404).json({
                message: "Organization not found"
            });
        }

        return res.status(200).json({
            message: "Organization fetched successfully",
            organization
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch organization",
            error: error.message
        });
    }
};


// Update logged-in user's organization
const updateMyOrganizationController = async (req, res) => {
    try {
        const { organizationName, domain, subscriptionPlan, settings } = req.body;

        const organization = await Organization.findByIdAndUpdate(
            req.user.organizationId,
            {
                organizationName,
                domain,
                subscriptionPlan,
                settings
            },
            { new: true, runValidators: true }
        );

        if (!organization) {
            return res.status(404).json({
                message: "Organization not found"
            });
        }

        return res.status(200).json({
            message: "Organization updated successfully",
            organization
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update organization",
            error: error.message
        });
    }
};


module.exports = {
    getAllOrganizationsController,
    getMyOrganizationController,
    getOrganizationByIdController,
    updateMyOrganizationController
};
