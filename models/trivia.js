const { default: mongoose, Schema } = require("mongoose");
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
    refToClientTriviaQuestions: {
        type: Schema.Types.Mixed
    },
    participantRef: {
        type: Schema.Types.Mixed
    },
}, {timestamps: true});

const Trivia = new mongoose.model("survey-trivia", triviaSchema);

function validateTrivia(question) {
    let schema;
    
    schema = Joi.object({
        title: Joi.string().min(3).required(),
        answers: Joi.array().min(1).required().items(Joi.string()),
        ownerType: Joi.string().valid("client", "participant").required(),
        rewards: Joi.number().required(),
        numberOfParticipantsRequired: Joi.number().min(1).required(),
    })

    return schema.validate(question);
}

module.exports = {
     Trivia,
 validateTrivia,
};
