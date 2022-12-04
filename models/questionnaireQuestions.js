const { default: mongoose, SchemaTypes } = require("mongoose");
const Joi = require("joi");

const surveyQuestionnaireSchema = new mongoose.Schema({
    questionnaireId: {
        type: mongoose.Types.ObjectId,
        ref: "survey-questionnaire",
        required: true,
    },
    text: {
        type: String,
        required: true,
        minLength: 3,
    },
    type: {
        type: String,
        enum: ["singleChoice", "multipleChoice","singleOpen", "multipleOpen", "rating", "upload", "number", "singleGrid", "multiGrid"],
        default:"singleChoice",
        required: true,
    },
    options: {
        type: SchemaTypes.Mixed,
        isCloseOption: {
            type: Boolean,
        }
    },
    showParentOptions: {
        type: Boolean,
    },
    hasChildQuestion: {
        type: Boolean,
        default: false,
    },
    childQuestionIds: {
        type: SchemaTypes.Mixed,
    },
    isChildQuestion: {
        type: Boolean,
        default: false,
    },
    showChildIfAnswered: {
        type: SchemaTypes.Mixed,
    },
    uploadType: {
        type: String,
    },
    columns: {
        type: SchemaTypes.Mixed,
    },
    rows: {
        type: SchemaTypes.Mixed,
    },
    hasTextPiping: {
        type: Boolean,
    },
    applyRandomisation: {
        type: Boolean,
    },
}, {timestamps: true})

const QuestionnaireQuestion = mongoose.model("survey-questionnaire-question", surveyQuestionnaireSchema);

function validateQuestionnaireQuestion(question) {
    let schema;

    schema = Joi.object({
        type: Joi.string().valid("singleChoice", "multipleChoice","singleOpen", "multipleOpen", "rating", "upload", "number", "singleGrid", "multiGrid").required(),
        text: Joi.string().min(3).required(),
    });

    return schema.validate(question);
}

module.exports = {
    QuestionnaireQuestion,
    validateQuestionnaireQuestion,
};