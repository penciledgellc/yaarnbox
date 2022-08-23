const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const triviaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    options: [],
    answer: {
        type: String,
        required: true,
    },
    project: {
        type:mongoose.Types.ObjectId,
        ref: "survey",
        required:true
    }
});

const Trivia = new mongoose.model("survey-trivia", triviaSchema);

function validateTrivia(question) {
    let schema;
    console.log(Object.keys(question))
    schema = Joi.object({
        title: Joi.string().min(3).required(),
        answer: Joi.string().required(),
        options: Joi.array().min(2).required(),
    });

    return schema.validate(question);
}

module.exports = {
     Trivia,
 validateTrivia,
};
