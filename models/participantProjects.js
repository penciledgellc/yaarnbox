const { Schema, default: mongoose } = require("mongoose");

const participantProjectSchema = new Schema({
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
    rewardsEarned: {
        type: Number,
    }

}, { timestamps: true });

const ParticipantProjects = mongoose.model("participant-projects", participantProjectSchema);

function validateParticipantProject(participant) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
    });

    return schema.validate(participant);
}

module.exports = {
    ParticipantProjects,
    validateParticipantProject,
}
