const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:5
    },
    email:{
        type: String,
        required: true,
        minlength: 5,
    },
    password:{
        type: String,
    required: true,
    minlength: 5,
    },
    accountType:{
        type:String,
        enum:["participant"],
        default:"participant"
            },
    verifiedEmail: {
      type: Boolean,
      default: false,
    },
    verificationCode:{
        type:String,
        require:true,
    },
    verificationCodeExpires:{
        type:Date,
        required:true
    }
},{timestamps:true})

//creating user model based on already defined user schema
const User = mongoose.model("participant-user", userSchema);


module.exports={User};