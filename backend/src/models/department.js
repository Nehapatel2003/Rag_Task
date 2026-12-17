const mongoose =  require("mongoose")

const departmentSchema = new mongoose.Schema({
    departmentName: {
        type: String,
        required: true,
        trim: true
    },
    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },
    created_At: {
        type: Date,
        default: Date.now
    }
});

module.exports =  mongoose.model("Department",departmentSchema);