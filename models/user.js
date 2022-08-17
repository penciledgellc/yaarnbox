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
enum:["client","participant","admin","new"],
default:"new"
    },
    accountConfigured:{
        type: Boolean,
        default: false,
    },
    accountVerified: {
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
    },
   resetPasswordToken:{
        type:String,
    },
    resetPasswordTokenExpires:{
        type:Date,
    },
},{timestamps:true})

//creating user model based on already defined user schema
module.exports = mongoose.model("user", userSchema);
