const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
    user:{
     type:mongoose.Schema.Types.ObjectId,
     ref:"user",
     required:true
    },
    dateOfBirth:{
        type:Date,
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
    skills:{
        type:String,
        required:true
    },
   image:{
      type:String
  },
  image_id:{
      type:String
  },
  image_url:{
      type:String
  },
},{timestamps:true})

function validateNewParticipant(info){
    const schema = Joi.object({
    dateOfBirth: Joi.string().required().label("Date of birth"),
    language:Joi.string().required().label("Language"),
    country:Joi.string().required().label("Contry"),
    state:Joi.string().required().label("State"),
 skills:Joi.string().required().label("Skill"),
    })
    
    return schema.validate(info)
    }

//creating user model based on already defined user schema
const User = mongoose.model("participant", userSchema);


module.exports={User,validateNewParticipant};