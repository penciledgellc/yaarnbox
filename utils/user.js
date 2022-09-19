const Joi = require("joi");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const { default: mongoose } = require("mongoose");
const AWS  = require("aws-sdk");
const fs = require("fs")
const  User = require("../models/user")

const s3 = new AWS.S3({
  accessKeyId:process.env.AWS_SECRET_KEY_ID,
  secretAccessKey:process.env.AWS_SECRET_ACCESS_KEY,
  region:"us-east-1"
})

exports.yaarnSocketIO = 'yaarn-socketio';

exports.generateHashedPassword = async function (rawPassword){
return await bcrypt.hash(rawPassword,10)
}

exports.comparePasswords = async function(rawPassword,originalPasswrd){
    return await bcrypt.compare(rawPassword,originalPasswrd)
}

exports.validateRequestBody = function(newUser,oldUser,emailOnly,passwordOnly){
    const newUserSchema = Joi.object({
name:Joi.string().min(5).required(),
email:Joi.string().required().min(5).email(),
password:Joi.string().required().min(5),
meetId:Joi.string().allow(null, '')
    })

    const oldUserSchema = Joi.object({
        email:Joi.string().required().min(5).email(),
        password:Joi.string().required().min(5)
            }) 

        const emailSchema = Joi.object({
            email:Joi.string().required().min(5).email()
        })

        const passwordSchema = Joi.object({
            password:Joi.string().required().min(5)
        })

   if(newUser)return newUserSchema.validate(newUser)
   if(oldUser) return oldUserSchema.validate(oldUser)
   if(emailOnly) return emailSchema.validate(emailOnly)
   if(passwordOnly) return passwordSchema.validate(passwordOnly)
} 

exports.generateAuthToken = function(id,accountType,userKey,accountConfigured){
    console.log(userKey)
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

 exports.isMongooseIdValid = ( passedId ) => {
    try {
  
      let validId = mongoose.Types.ObjectId(passedId);
  
      return true;
  
    } catch (error) {
        
      return false;
  
    }
  }


  exports.uploadFile = async function(filePath,uniqueKey){
    const blob = fs.readFileSync(filePath)
    return await s3.upload({
      Bucket:"yaarnbox",
      Key:uniqueKey,
      Body:blob,
    }).promise()
  }
  
  
  exports.deleteUploadedFile = function(key){
  return s3.deleteObject({
    Bucket:"yaarnbox",
    Key:key
  },function(err,data){
    if (err) console.log(err);  // error
    else console.log("Deleted item on s3!");                 
  })
  }

  exports.deleteFile = async (file) => {  
    await unlink(`uploads/${file}`, function (err) {
      if(err) console.log(err)
      else console.log(`${file} deleted!`)
        });
  }


  exports.isUserAllowed = async (id) =>{
    const user = await User.findOne({_id:id,accountVerified:true,accountConfigured:true})
    if(user) return {status:true, user}
    else  return {status:false,message:"Not Authorized!"}
  }

  