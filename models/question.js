const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const questionSchema = new mongoose.Schema({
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
    project: {
        type:mongoose.Types.ObjectId,
        ref: "survey",
        required:true
    }
});

const Question = new mongoose.model("survey-question", questionSchema);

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
