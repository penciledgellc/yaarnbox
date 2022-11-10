const Joi = require("joi");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const { default: mongoose } = require("mongoose");
const AWS = require("aws-sdk");
const fs = require("fs")
const User = require("../models/user")
const cloudinary = require("cloudinary").v2;
const { unlink } = require("fs")
const streamifier = require("streamifier");
const Flutterwave = require("flutterwave-node-v3");

const flw = new Flutterwave("FLWPUBK-c6bced8e1ab7f78a2ad3589a4d4bb62f-X",
  "FLWSECK-f384caf7961959c48a0dbd2c3d32b94c-X");

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_SECRET_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: "us-east-1"
})

function uploadConfig() {
  return cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

exports.yaarnSocketIO = 'yaarn-socketio';

exports.generateHashedPassword = async function (rawPassword) {
  return await bcrypt.hash(rawPassword, 10)
}

exports.comparePasswords = async function (rawPassword, originalPasswrd) {
  return await bcrypt.compare(rawPassword, originalPasswrd)
}

exports.validateRequestBody = function (newUser, oldUser, emailOnly, passwordOnly) {
  const newUserSchema = Joi.object({
    name: Joi.string().min(5).required(),
    email: Joi.string().required().min(5).email(),
    password: Joi.string().required().min(5),
    meetId: Joi.string().allow(null, '')
  })

  const oldUserSchema = Joi.object({
    email: Joi.string().required().min(5).email(),
    password: Joi.string().required().min(5)
  })

  const emailSchema = Joi.object({
    email: Joi.string().required().min(5).email()
  })

  const passwordSchema = Joi.object({
    password: Joi.string().required().min(5)
  })

  if (newUser) return newUserSchema.validate(newUser)
  if (oldUser) return oldUserSchema.validate(oldUser)
  if (emailOnly) return emailSchema.validate(emailOnly)
  if (passwordOnly) return passwordSchema.validate(passwordOnly)
}

exports.validateAdmin = (user) =>{
const schema = Joi.object({
  name: Joi.string().min(5).required(),
  email: Joi.string().required().min(5).email(),
})

return schema.validate(user)
}

exports.generateAuthToken = function (id, accountType, userKey, accountConfigured, user) {
  console.log(userKey)
  const token = jwt.sign(
    { id, accountType, accountConfigured, user }, `${process.env.PRIVATE_KEY}_${userKey}`,
  )

  return token;
}

exports.generateVerificationCode = function () {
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

exports.isMongooseIdValid = (passedId) => {
  try {

    let validId = mongoose.Types.ObjectId(passedId);

    return true;

  } catch (error) {

    return false;

  }
}


// exports.uploadFile = async function(filePath,uniqueKey){
//   const blob = fs.readFileSync(filePath)
//   return await s3.upload({
//     Bucket:"yaarnbox",
//     Key:uniqueKey,
//     Body:blob,
//   }).promise()
// }

exports.uploadFile = (file) => {
  uploadConfig()
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      file,
      { resource_type: "auto", folder: `yaarnboxmax` },
      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error)
        }
      },

    );
  });
};

exports.deleteUploadedFile = function (id) {
  uploadConfig()
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(
      id,
      { resource_type: "image" },
      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      }
    );
  })
}

exports.uploadMessagefile = function (buffer) {
  uploadConfig()
  return new Promise((resolve, reject) => {
    let stream = cloudinary.uploader.upload_stream({ folder: `yaarnboxmax`, format: "raw", }, (error, result) => {
      if (result) {
        resolve(result);
      } else {
        reject(error);
      }
    });

    streamifier.createReadStream(buffer).pipe(stream);
  });

}

// exports.deleteUploadedFile = function(key){
// return s3.deleteObject({
//   Bucket:"yaarnbox",
//   Key:key
// },function(err,data){
//   if (err) console.log(err);  // error
//   else console.log("Deleted item on s3!");                 
// })
// }



exports.deleteFile = async (file) => {
  await unlink(`uploads/${file}`, function (err) {
    if (err) console.log(err)
    else console.log(`${file} deleted!`)
  });
}


exports.isUserAllowed = async (id) => {
  const user = await User.findOne({ _id: id, accountVerified: true, accountConfigured: true })
  if (user) return { status: true, user }
  else return { status: false, message: "Not Authorized!" }
}


exports.getAirtime = async (amount, customer) => {
  const details = {
    country: "NG",
    type: "AIRTIME",
    recurrence: 'ONCE',
    amount,
    customer,
    reference: Date.now(),
  }
  return await flw.Bills.create_bill(details)
}

