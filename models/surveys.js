const { default: mongoose } = require("mongoose");

const surveySchema = new mongoose.Schema({
    project: {
        ref: "project",
    },
    owner: {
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