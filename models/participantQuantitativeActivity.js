const Joi = require("joi");
const { Schema, default: mongoose } = require("mongoose");

const participantActivitySchema = new Schema({
    participant: {
        type: Schema.Types.ObjectId,
        ref: "participant",
    },
    typeOfQuantitativeResearch: {
        type: String,
        enum: ["survey", "questionnaire", "trivia", "poll"],
        required: true,
    },
    questions: {
        type: Schema.Types.Mixed,
    },
    refToPoll: {
        type: Schema.Types.ObjectId,
    },
    refToQuestion: {
        type: Schema.Types.ObjectId,
    },
    answers: {
        type: Schema.Types.Mixed,
    },
    score: {
        type: Number,
    },
    email: {
        type: String,
    },
    externalParticipant: {
        type: Boolean,
    }
}, { timestamps: true })

const ParticipantQuantitativeActivity = mongoose.model("participant-quantitative-activity", participantActivitySchema);

function validateParticipantQuantitativeActivity ({ activity = {}, validateTriviaActivity = false, validatePollActivity } = {}) {
    let schema;

    if (validateTriviaActivity) {
        schema = Joi.object({
            score: Joi.number().required().min(0),
            typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
            participant: Joi.string().required(),
        })
        return schema.validate(activity);
    }

    if (validatePollActivity) {
        schema = Joi.object({
            typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
            participant: Joi.string().required(),
        });
        return schema.validate(activity);
    }
    
    schema = Joi.object({
        questions: Joi.array().items(Joi.string()).required(),
        answers: Joi.array().items(Joi.string()).required(),
        typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
        participant: Joi.string().required(),
    });
    
    return schema.validate(activity);
}

function validateExternalParticipantQuantitativeActivity ({ activity = {}, validateTriviaActivity = false, validatePollActivity } = {}) {
    let schema;

    if (validateTriviaActivity) {
        schema = Joi.object({
            score: Joi.number().required().min(0),
            typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
            email: Joi.string().required().email(),
        })
        return schema.validate(activity);
    }

    if (validatePollActivity) {
        schema = Joi.object({
            typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
            email: Joi.string().required().email(),
        });
        return schema.validate(activity);
    }
    
    schema = Joi.object({
        questions: Joi.array().items(Joi.string()).required(),
        answers: Joi.array().items(Joi.string()).required(),
        typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
        email: Joi.string().required().email(),
    });
    
    return schema.validate(activity);
}

module.exports = {
    ParticipantQuantitativeActivity,
    validateParticipantQuantitativeActivity,
    validateExternalParticipantQuantitativeActivity
}
