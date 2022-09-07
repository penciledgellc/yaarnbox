const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const triviaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    answers: [],
    project: {
        type:mongoose.Types.ObjectId,
        ref: "project",
        required:true
    }
}, {timestamps: true});

const Trivia = new mongoose.model("survey-trivia", triviaSchema);

function validateTrivia(question) {
    let schema;
    
    schema = Joi.object({
        title: Joi.string().min(3).required(),
        answers: Joi.array().min(1).required().items(Joi.string()),
    })

    return schema.validate(question);
}

module.exports = {
     Trivia,
 validateTrivia,
};
