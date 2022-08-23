const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const pollSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    pollChoices: [
        {
            countFor: {
                type: Number,
                default: 0,
            },
            countAgainst: {
                type: Number,
                default: 0,
            },
            pollOption: {
                type: String,
                required: true,
            }
        }
    ],
    project: {
        type:mongoose.Types.ObjectId,
        ref: "survey",
        required:true
    }
});

const Poll = new mongoose.model("survey-poll", pollSchema);

function validatePoll(question) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        pollChoices: Joi.array().min(2).required().items(Joi.object({
            pollOption: Joi.string().required(),
        }))
    });

    return schema.validate(question);
}

module.exports = {
     Poll,
    validatePoll,
};
