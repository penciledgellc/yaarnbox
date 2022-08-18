const mongoose = require("mongoose");
const Joi = require("joi");

const adminSchema = new mongoose.Schema({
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
        enum:["admin"],
        default:"admin"
    },
    accountConfigured:{
        type:Boolean,
        enum:[true],
        default:true
    }
},{timestamps:true})

//creating user model based on already defined user schema
module.exports = mongoose.model("admin", adminSchema);
