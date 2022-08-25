const { default: mongoose } = require("mongoose");
const Joi = require("joi");
const { text } = require("express");

const triviaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    questions: [
        {
            text: {
                type: String,
            },
            options: [],
        }
    ],
    answers: [],
    project: {
        type:mongoose.Types.ObjectId,
        ref: "survey",
        required:true
    }
});

const Trivia = new mongoose.model("survey-trivia", triviaSchema);

function validateTrivia(question) {
    let schema;
    
    schema = Joi.object({
        title: Joi.string().min(3).required(),
        questions: Joi.array().min(1).required().items(Joi.object({
            text: Joi.string().min(3).required(),
            options: Joi.array().required(),
        })),
        answers: Joi.array().min(1).required().items(Joi.string()),
    })

    return schema.validate(question);
}

module.exports = {
     Trivia,
 validateTrivia,
};
