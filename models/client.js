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
enum:["client"],
default:"client"
    },
    accountConfigured:{
        type: Boolean,
        default: false,
    },
    company:{
        type:Object,
        default:{
            name:{type:String},
            country:{type:String},
            state:{type:String},
            type:{type:String},
            role:{type:String},
        }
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
const User = mongoose.model("client-user", userSchema);


module.exports={User};