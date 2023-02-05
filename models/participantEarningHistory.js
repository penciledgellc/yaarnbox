const Joi = require("joi");
const { Schema, model } = require("mongoose");

const participantEarningHistory = new Schema({
    participant: {
        type: Schema.Types.ObjectId,
        ref: "participant",
        required: true,
    },
    project: {
        type: Schema.Types.ObjectId,
        ref: "project",
        required: true,
    },
    rewardEarned: {
        type: Number,
        required: true,
    },
}, { timestamps: true })


const ParticipantEarningHistory = model("participant-earning", participantEarningHistory);

module.exports = {
    ParticipantEarningHistory,
}
