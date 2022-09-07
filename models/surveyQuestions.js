const { default: mongoose, SchemaTypes } = require("mongoose");
const Joi = require("joi");

const surveyQuestionSchema = new mongoose.Schema({
    surveyId: {
        type: mongoose.Types.ObjectId,
        ref: "survey",
        required: true,
    },
    text: {
        type: String,
        required: true,
        minLength: 3,
    },
    type: {
        type: String,
        enum: ["singleChoice", "multipleChoice", "singleOpen", "multipleOpen", "rating"],
        default: "singleChoice",
        required: true,
    },
    options: {
        type: SchemaTypes.Mixed,
    },
    hasChildQuestion: {
        type: Boolean,
        default: false,
    },
    childQuestionId: {
        type: mongoose.Types.ObjectId,
        ref: "survey-question",
    },
    isChildQuestion: {
        type: Boolean,
        default: false,
    },
}, {timestamps: true})

const SurveyQuestion = mongoose.model("survey-question", surveyQuestionSchema);

function validateSurveyQuestion(question) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        type: Joi.string().valid("singleChoice", "multipleChoice","singleOpen", "multipleOpen","rating").required(),
        text: Joi.string().min(3).required(),
    });

    return schema.validate(question);
}

module.exports = {
    SurveyQuestion,
    validateSurveyQuestion,
};