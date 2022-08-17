const Joi = require("joi");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const bcrypt = require("bcrypt")

exports.generateHashedPassword = async function (rawPassword){
return await bcrypt.hash(rawPassword,10)
}

exports.comparePasswords = async function(rawPassword,originalPasswrd){
    return await bcrypt.compare(rawPassword,originalPasswrd)
}

exports.validateRequestBody = function(newUser,oldUser,emailOnly){
    const schema = Joi.object(newUser?{
name:Joi.string().min(5).required().label("Name"),
email:Joi.string().required().min(5).email().label("Email"),
password:Joi.string().required().min(5).label("Passsword")
    }:oldUser?{
        email:Joi.string().required().min(5).email().label("Email"),
        password:Joi.string().required().min(5).label("Passsword")
    }:emailOnly?{email:Joi.string().required().min(5).email().label("Email")}:null)

    return schema.validate(newUser?newUser:oldUser?oldUser:newUser?newUser:null)
} 

exports.generateAuthToken = function(id,accountType,userKey,accountConfigured){
    const token = jwt.sign(
        {id,accountType,accountConfigured},`${process.env.PRIVATE_KEY}_${userKey}`,
    )

    return token;
}

exports.generateVerificationCode=function(){
    return {
        code: crypto.randomBytes(5).toString('hex'),
        expires: Date.now() + 300000 //expires in an 5 minute
    }
}

 //generates reset password token
 exports.generateResetPasswordToken = function () {
    return {
        token: crypto.randomBytes(20).toString('hex'),
        expires: Date.now() + 3600000 //expires in an hour
     }
 }