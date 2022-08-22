const { default: mongoose } = require("mongoose");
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
    type: {
        type: String || Boolean,
        enum: ["singleChoice", "multipleChoice","singleOpen", "multipleOpen"],
        default:"singleChoice",
    },
    options:[]
})

const Survey = mongoose.model("survey", surveySchema);

function validateSurvey(survey) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
    });

    return schema.validate(survey);
}

module.exports = {
    Survey,
    validateSurvey,
};