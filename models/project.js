const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    researchType: {
        type: String,
        required: true,
        enum: ["qualitative", "quantitative"],
    },
    goal: {
        type: String,
        minLength: 5,
        required: true,
    },
    startDate: {
        type: Date,
    },
    endDate: {
        type: Date,
    },
    duration: {
        type: String,
    },
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "client",
        required: true,
    },
    participantsCount: {
        type: Number,
        default: 0
    },
}, {timestamps: true})

const Project = mongoose.model("project", projectSchema);

function validateProject(project) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        goal: Joi.string().min(5).required(),
        researchType: Joi.string().valid("qualitative", "quantitative").required(),
    });

    return schema.validate(project);
}

module.exports = {
    Project,
    validateProject,
};