const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const surveySchema = new mongoose.Schema({
    project: {
        type:mongoose.Types.ObjectId,
        ref: "project",
    },
    owner: {
        type:mongoose.Types.ObjectId,
        ref: "user",
    },
    title: {
        type: String,
        required: true,
        minLength: 3,
    }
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