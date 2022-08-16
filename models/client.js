const Joi = require("joi");
const { default: mongoose } = require("mongoose");
const { accountTypes } = require("../utils/utils");

const clientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 5,
    },
    email: {
        type: String,
        required: true,
        minlength: 5,
    },
    accountType: {
        type: String,
        default: accountTypes.clientAccount,
    },
    password: {
        type: String,
        required: true,
        minlength: 5,
    },
    company: {
        type: Object,
        default: {
            name: "",
            industry: "",
            country: "",
            state: "",
            role: "",
        }
    },
    verified: {
        type: Boolean,
        default: false,
    },
    verificationToken: {
        type: String,
    },
    resetPasswordToken: {
        type: String,
    },
    resetPasswordExpires: {
        type: Date,
    },
})

const Client = mongoose.model("", clientSchema);

const validateNewClient = (user) => {
    const schema = Joi.object({
        name: Joi.string().min(5).required(),
        email: Joi.string().min(5).required().email(),
        password: Joi.string().min(5).required(),
    });

    return schema.validate(user);

}

module.exports = {
    Client,
    validateNewClient,
}
