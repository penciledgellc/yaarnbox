const { default: mongoose, Schema } = require("mongoose");
const Joi = require("joi");

const surveySchema = new mongoose.Schema({
    project: {
        type:mongoose.Types.ObjectId,
        ref: "project",
        required:true
    },
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    ownerType: {
        type: String,
        enum: ["client", "participant"],
        required: true,
    },
    duration: {
        type: String,
        enum: ["0 - 20", "20 - 40", "40 - 60"],
        required: true,
    },
    numberOfParticipantsRequired: {
        type: Number,
    },
    refToClientSurveyQuestions: {
        type: Schema.Types.Mixed
    },
    participantRef: {
        type: Schema.Types.Mixed
    }
}, {timestamps: true})

const Survey = mongoose.model("survey", surveySchema);

function validateSurvey(survey) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        ownerType: Joi.string().valid("client", "participant").required(),
        duration: Joi.string().valid("0 - 20", "20 - 40", "40 - 60").required(),
        numberOfParticipantsRequired: Joi.number().min(1).required(),
    });

    return schema.validate(survey);
}

module.exports = {
    Survey,
    validateSurvey,
};