const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const triviaSchema = new mongoose.Schema({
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
    });

    return schema.validate(question);
}

module.exports = {
     Trivia,
 validateTrivia,
};
