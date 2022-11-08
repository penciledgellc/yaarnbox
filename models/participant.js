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
    industry:{
        type:String,
        required:true
    },
    gender: {
        type: String,
        required: true,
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

function validateNewParticipant(info,update){
    const infoSchema = Joi.object({
    ageGroup: Joi.string().required().label("Age Group"),
    language:Joi.string().required().label("Language"),
    country:Joi.string().required().label("Contry"),
    state:Joi.string().required().label("State"),
    industry:Joi.string().required().label("Industry"),
    gender:Joi.string().required().label("Gender"),
    })
    
    const updateSchema = Joi.object({
        email:Joi.string().email().required(),
        industry:Joi.string().required().label("Industry"),
        name:Joi.string().required()
        })

        if(update) return updateSchema.validate(update)
    else return infoSchema.validate(info)
    }

//creating user model based on already defined user schema
const User = mongoose.model("participant", userSchema);


module.exports={User,validateNewParticipant};