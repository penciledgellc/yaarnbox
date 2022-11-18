const Joi = require("joi");
const { default: mongoose, Schema } = require("mongoose");

const reportDataSchema = new mongoose.Schema({
    reportId: {
        type: mongoose.Types.ObjectId,
        ref: "report",
        required: true,
    },
    dataType: {
        type: String,
        required: true,
        minLength: 1,
    },
    labels: {
        type: Schema.Types.Mixed,
    },
    textType: {
        type: Boolean,
    },
    question: {
        type: String,
    },
    answers: {
        type: Schema.Types.Mixed,
    },
    tableType: {
        type: Boolean,
    },
    multipleTables: {
        type: Boolean,
    },
    numberOfTables: {
        type: Number,
    },
    rowNameData: {
        type: Schema.Types.Mixed,
    },
    imgStr: {
        type: String,
    },
    title: {
        type: String,
    },
    total: {
        type: Number,
    },
    uploadType: {
        type: Boolean,
    }
})

const ReportData = mongoose.model("report-data", reportDataSchema);

module.exports = {
    ReportData,
}
