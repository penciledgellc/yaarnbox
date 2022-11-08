const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const reportSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 1,
    },
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "client",
        required: true,
    },
    researchType: {
        type: String,
        required: true,
        enum: ["qualitative", "quantitative"],
    },
}, { timestamps: true })

const Report = mongoose.model("report", reportSchema);

function validateReport(report) {
    let schema;

    schema = Joi.object({
        title: Joi.string().min(1).required(),
        data: Joi.array().min(1).required(),
        researchType: Joi.string().valid("qualitative", "quantitative").required(),
    });

    return schema.validate(report);
}

module.exports = {
    Report,
    validateReport,
}
