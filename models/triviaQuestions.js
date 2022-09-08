const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const triviaQuestionsSchema = new mongoose.Schema({
    trivia_id: {
        type: mongoose.Types.ObjectId,
        ref: "survey-trivia",
        required: true,
    },
    questions: {
        text: {
            type: String,
        },
        options: [],
    },
}, {timestamps: true});

const TriviaQuestion = new mongoose.model("survey-trivia-question", triviaQuestionsSchema);

function validateTriviaQuestions(question) {
    let schema;
    
    schema = Joi.object({
        questions: Joi.array().min(1).required().items(Joi.object({
            text: Joi.string().min(3).required(),
            options: Joi.array().required().items(Joi.string()),
        })),
    })

    return schema.validate(question);
}

module.exports = {
     TriviaQuestion,
 validateTriviaQuestions,
};
