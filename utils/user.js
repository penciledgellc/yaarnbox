const Joi = require("joi");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

exports.validateRequestBody = function(newUser,oldUser){
    const schema = Joi.object(newUser?{
name:Joi.string().min(5).required().label("Name"),
email:Joi.string().required().min(5).email().label("Email"),
password:Joi.string().required().min(5).label("Passsword")
    }:{
        email:Joi.string().required().min(5).email().label("Email"),
        password:Joi.string().required().min(5).label("Passsword")
    })

    return schema.validate(newUser?newUser:oldUser)
} 

exports.generateAuthToken = function(email,name,id,accountType,accountConfigured,userKey){
    const token = jwt.sign(
        accountType==="client"?
        {id,accountType,accountConfigured,name,email}:
        {id,accountType,name,email},
        `${process.env.PRIVATE_KEY}_${userkey}`,
    )

    return token;
}

exports.generateVerificationCode=function(){
    return {
        token: crypto.randomBytes(5).toString('hex'),
        expires: Date.now() + 3600000 //expires in an hour
    }
}