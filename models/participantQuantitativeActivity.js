const Joi = require("joi");
const { Schema, default: mongoose } = require("mongoose");

const participantActivitySchema = new Schema({
    participant: {
        type: Schema.Types.ObjectId,
        ref: "participant",
        required: true,
    },
    typeOfQuantitativeResearch: {
        type: String,
        enum: ["survey", "questionnaire", "trivia", "poll"],
        required: true,
    },
    questionText: {
        type: String,
    },
    refToPoll: {
        type: Schema.Types.ObjectId,
    },
    refToQuestion: {
        type: Schema.Types.ObjectId,
    },
    answer: {
        type: String,
    },
    score: {
        type: Number,
    },
})

const ParticipantQuantitativeActivity = mongoose.model("participant-quantitative-activity", participantActivitySchema);

function validateParticipantQuantitativeActivity ({ activity = {}, validateTriviaActivity = false, validatePollActivity } = {}) {
    let schema;

    if (validateTriviaActivity) {
        schema = Joi.object({
            score: Joi.number().required().min(0),
            typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
        })
        return schema.validate(activity);
    }

    if (validatePollActivity) {
        schema = Joi.object({
            typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
        });
        return schema.validate(activity);
    }
    
    schema = Joi.object({
        questionText: Joi.string().min(3).required(),
        answer: Joi.string().required(),
        typeOfQuantitativeResearch: Joi.string().valid("survey", "questionnaire", "trivia", "poll").required(),
    });
    
    return schema.validate(activity);
}

module.exports = {
    ParticipantQuantitativeActivity,
    validateParticipantQuantitativeActivity,
}
