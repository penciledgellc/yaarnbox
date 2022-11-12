const Joi = require("joi");
const { Schema, default: mongoose } = require("mongoose");

const participantFileSchema = new Schema({
    question: {
        type: String,
        required: true,
    },
    typeOfFile: {
        type: String,
        enum: ["image", "audio", "video"],
        required: true,
    },
    fileName: {
        type: String,
        required: true,
    },
    fileId: {
        type: String,
        required: true,
    },
    fileUrl: {
        type: String,
        required: true,
    },
})

const ParticipantQuantitativeFile = mongoose.model("participant-quantitative-file", participantFileSchema);

function validateNewParticipantQuantitativeFile (fileObject) {
    let schema;
    
    schema = Joi.object({
        question: Joi.string().required(),
        fileName: Joi.string().required(),
        typeOfFile: Joi.string().valid("image", "audio", "video").required(),
        fileId: Joi.string().required(),
        fileUrl: Joi.string().required(),
    });
    
    return schema.validate(fileObject);
}

module.exports = {
    ParticipantQuantitativeFile,
    validateNewParticipantQuantitativeFile,
}
