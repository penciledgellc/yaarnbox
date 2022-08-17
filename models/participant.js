const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
    user:{
     type:mongoose.Schema.Types.ObjectId,
     ref:"user",
     required:true
    }
},{timestamps:true})

//creating user model based on already defined user schema
const User = mongoose.model("participant", userSchema);


module.exports={User};