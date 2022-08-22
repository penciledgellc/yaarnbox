const { default: mongoose } = require("mongoose");

const questionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    type: {
        type: String,
        enum: ["text"],
        default:"text",
    },
    survey: {
        type:mongoose.Types.ObjectId,
        ref: "survey",
    }
});

const Question = new mongoose.model("survey-trivia", questionSchema);

function validateQuestion(question) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
    });

    return schema.validate(question);
}

module.exports = {
    Question,
    validateQuestion,
};
