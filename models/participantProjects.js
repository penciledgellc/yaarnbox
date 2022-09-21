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
    title: {
        type: String,
        required: true,
        minLength: 3,
    },
    goal: {
        type: String,
        minLength: 5,
        required: true,
    },
    room:{
        type:Schema.Types.ObjectId,
        ref:"room"
    },
    researchType: {
        type: String,
        required: true,
        enum: ["qualitative", "quantitative"],
    },
    rewardsEarned: {
        type: Number,
        default: 0
    }

}, { timestamps: true });

const ParticipantProjects = mongoose.model("participant-projects", participantProjectSchema);

function validateParticipantProject(participant) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(3).required(),
        goal: Joi.string().min(5).required(),
        researchType: Joi.string().valid("qualitative", "quantitative").required(),
    });

    return schema.validate(participant);
}

module.exports = {
    ParticipantProjects,
    validateParticipantProject,
}
