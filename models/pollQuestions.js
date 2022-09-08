const { default: mongoose } = require("mongoose");
const Joi = require("joi");

const pollChoiceSchema = new mongoose.Schema({
    poll_id: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "survey-poll"
    },
    pollChoices: {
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
    },
}, {timestamps: true});

const PollChoice = new mongoose.model("survey-poll-choice", pollChoiceSchema);

function validatePollChoice(poll) {
    let schema;

    schema = Joi.object({
        pollChoices: Joi.array().min(2).required().items(Joi.object({
            pollOption: Joi.string().required(),
        }))
    });

    return schema.validate(poll);
}

module.exports = {
    PollChoice,
    validatePollChoice,
};
