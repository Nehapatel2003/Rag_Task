const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema({

    organizationName: {
        type: String,
        required: true
    },

    domain: {
        type: String,
        default: ""
    },

    subscriptionPlan: {
        type: String,
        default: "Free"
    },

    settings: {
        type: Object,
        default: {}
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

const Organization = mongoose.model("Organization", organizationSchema);

module.exports = Organization;