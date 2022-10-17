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
    paymentPlan:{
        type:String,
        enum:[
        "basic",
        "premium",
        "enterprise"],
    },
    chargeType:{
        type:String,
        enum:["yearly","monthly"]
    },
    paidAt:{
        type:String,
    default:"paidAt"
    },
    nextPaymentAt:{
        type:String,
        default:"nextPaymentAt"
    },
    paymentAmount:{
type:Number,
default:0
    },
    isPaid:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

//creating user model based on already defined user schema
module.exports = mongoose.model("user", userSchema);
