const Joi = require("joi");
const { default: mongoose, Schema } = require("mongoose");

const reportSubDataSchema = new mongoose.Schema({
    label: {
        type: String,
    },
    data: {
        type: Schema.Types.Mixed,
    },  
    reportDataId: {
        type: mongoose.Types.ObjectId,
        ref: "report-data",
        required: true,
    },
    tableColumnKey: {
        type: Schema.Types.Mixed,
    },
    tableColumnValue: {
        type: Schema.Types.Mixed,
    },
    tableNumber: {
        type: Number,
    },
    typeOfFile: {
        type: String,
        enum: ["image", "audio", "video"],
    },
    fileName: {
        type: String,
    },
    fileId: {
        type: String,
    },
    fileUrl: {
        type: String,
    },
})

const ReportSubData = mongoose.model("report-sub-data", reportSubDataSchema);

module.exports = {
    ReportSubData,
}
