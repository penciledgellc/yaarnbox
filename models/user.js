const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
    client:{
        type:mongoose.Types.ObjectId,
        ref:"client"
    },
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
enum:["client","participant","new"],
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
    },
    verificationCodeExpires:{
        type:Date,
    },
   resetPasswordToken:{
        type:String,
    },
    resetPasswordTokenExpires:{
        type:Date,
    },
    paymentPlan:{
        type:String,
        enum:[
        "basic",
        "premium",
        "enterprise"],
    },
    paymentAmount:{
type:Number,
default:0
    },
    isPaid:{
        type:Boolean,
        default:false
    },
    image:{
        type:String,
    },
    image_url:{
        type:String,
    },
    image_id:{
        type:String,
    },
    companyName:{
        type:String,
    },
    companyType:{
        type:String,
    },
    userRole:{
        type:String,
    },
    points:{
        type:Number,
    default:0
    },
    subUser:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

//creating user model based on already defined user schema
module.exports = mongoose.model("user", userSchema);
