const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
    user:{
     type:mongoose.Schema.Types.ObjectId,
     ref:"user",
     required:true
    },
    ageGroup:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    profession:{
        type:String,
        required:true
    },
    gender: {
        type: String,
        required: true,
    },
},{timestamps:true})

function validateNewParticipant(info){
    const schema = Joi.object({
    ageGroup: Joi.string().required().label("Age Group"),
    language:Joi.string().required().label("Language"),
    country:Joi.string().required().label("Contry"),
    state:Joi.string().required().label("State"),
    profession:Joi.string().required().label("Profession"),
    gender:Joi.string().required().label("Gender"),
    })
    
    return schema.validate(info)
    }

//creating user model based on already defined user schema
const User = mongoose.model("participant", userSchema);


module.exports={User,validateNewParticipant};