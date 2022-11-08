const { default: mongoose, Schema } = require("mongoose");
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
    },
    ownerType: {
        type: String,
        enum: ["client", "participant"],
        required: true,
    },
    rewards: {
        type: Number,
        required: true,
    },
    numberOfParticipantsRequired: {
        type: Number,
    },
    refToClientPollQuestions: {
        type: Schema.Types.Mixed
    },
    participantRef: {
        type: Schema.Types.Mixed
    }
}, {timestamps: true});

const Poll = new mongoose.model("survey-poll", pollSchema);

function validatePoll(question) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        ownerType: Joi.string().valid("client", "participant").required(),
        rewards: Joi.number().required(),
        numberOfParticipantsRequired: Joi.number().min(1).required(),
    });

    return schema.validate(question);
}

module.exports = {
     Poll,
    validatePoll,
};
