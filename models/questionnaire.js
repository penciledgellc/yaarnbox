const { default: mongoose, Schema } = require("mongoose");
const Joi = require("joi");

const questionnaireSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    project: {
        type:mongoose.Types.ObjectId,
        ref: "project",
        required:true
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
    refToClientQuestionnaireQuestions: {
        type: Schema.Types.Mixed
    },
    participantRef: {
        type: Schema.Types.Mixed
    }
}, {timestamps: true});

const Questionnaire = new mongoose.model("survey-questionnaire", questionnaireSchema);

function validateQuestionnaire(questionnaire) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        ownerType: Joi.string().valid("client", "participant").required(),
        duration: Joi.string().valid("0 - 20", "20 - 40", "40 - 60").required(),
        numberOfParticipantsRequired: Joi.number().min(1).required(),
    });

    return schema.validate(questionnaire);
}

module.exports = {
    Questionnaire,
    validateQuestionnaire,
};
