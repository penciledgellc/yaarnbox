const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
   user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
   },
   companyName:{
    type:String,
    required:true,
   },
   companyType:{
    type:String,
    required:true,
   },
   country:{
    type:String,
    required:true,
   },
   state:{
    type:String,
    required:true,
   },
   userRole:{
    type:String,
    required:true,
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

//creating user model based on already defined user schema
const User = mongoose.model("client", userSchema);


function validateNewClient(info,update){
const infoSchema = Joi.object({
companyName: Joi.string().required().label("Company name"),
companyType:Joi.string().required().label("Industry type"),
country:Joi.string().required().label("Contry"),
state:Joi.string().required().label("State"),
userRole:Joi.string().required().label("Job role"),
})

const updateSchema = Joi.object({
    companyName: Joi.string().required().label("Company name"),
    companyType:Joi.string().required().label("Industry type"),
    userRole:Joi.string().required().label("Job role"),
    email:Joi.string().email().required(),
    })

    if(update) return updateSchema.validate(update)
else return infoSchema.validate(info)
}

module.exports={User,validateNewClient};