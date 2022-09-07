const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const pollSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    project: {
        type:mongoose.Types.ObjectId,
        ref: "project",
        required:true
    }
}, {timestamps: true});

const Poll = new mongoose.model("survey-poll", pollSchema);

function validatePoll(question) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
    });

    return schema.validate(question);
}

module.exports = {
     Poll,
    validatePoll,
};
