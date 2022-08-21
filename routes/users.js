const express = require("express");
const router = express.Router();
const User = require("../models/user");
const {validateRequestBody, generateHashedPassword,
    generateAuthToken, generateVerificationCode,generateResetPasswordToken}  = require("../utils/user")
const _ = require("lodash");
const bcrypt = require("bcrypt");
const emailService = require("../services/emailService");
const {userAuth} = require("../middlewares/auth");

router.post("/signup",async(req,res)=>{
    const { error } = validateRequestBody(req.body,null,null,null);
    if (error) return res.status(400).send(error.details[0].message);
  
    //checks if user already exists
    let user = await User.findOne({email: req.body.email});
    if (user) return res.status(400).send("Email already registered !");
  
    //all values of req.body sent to DB
    const { name, email, password} = req.body;
    
    user = new User({
        name, email, password,
        verificationCode:generateVerificationCode().code,
        verificationCodeExpires:generateVerificationCode().expires

    })
  
    //hashing passwords
    user.password = await generateHashedPassword(user.password);
    await user.save();

    //mail user
    emailService(user.email,{verificationCode:user.verificationCode,
        subject:"Your account has been created!",
        template:"verifyAccount",
        name:user.name
    })
    console.log("Mail user");
    return res.status(200).send(_.pick(user,["_id","name","email",
    "accountConfigured","accountVerified","accountType"]))
})

router.post("/login",async(req,res)=>{
    const { error } = validateRequestBody(null,req.body,null,null);
    if (error) return res.status(400).send(error.details[0].message);

    const user = await User.findOne({email: req.body.email});
if(!user) return res.status(404).send("User not found!")

const validPassword = await bcrypt.compare(req.body.password, user.password);
  if (!validPassword) return res.status(400).send("Invalid email or password");
else{
    //returns user's JWT
const token = generateAuthToken(user._id,user.accountType,
    user.accountType==="new"?process.env.USER_KEY:user.accountType==="client"?
    process.env.CLIENT_KEY:process.env.PARTICIPANT_KEY,user.accountConfigured);

return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(200)
  .send(_.pick(user,["_id","name","email","accountType","accountConfigured","accountVerified"]))
}
})

router.get("/verify-account/:verificationCode", async (req, res) => {

    const user = await User.findOne({ verificationCode: req.params.verificationCode,
         verificationCodeExpires: { $gt: Date.now() } });

    if (!user) return res.status(404).send("Invalid token provided or user with token not found");

    user.verificationCode = null;
    user.accountVerified = true;

    await user.save();

    const token = generateAuthToken(user._id,user.accountType,process.env.USER_KEY,user.accountConfigured);

    return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(200)
    .send("Successfully verified account!");

});

router.get("/reset-password/:email", async (req, res) => {

    const {error} = validateRequestBody(null,null,{email:req.params.email},null)

    if (error) return res.status(400).send(error.details[0].message);

    const existingClient = await User.findOne({ email: req.params.email});

    if (!existingClient) return res.status(404).send("Email not registered.");

    existingClient.resetPasswordToken = generateResetPasswordToken().token;
    existingClient.resetPasswordTokenExpires = generateResetPasswordToken().expires;

    await existingClient.save();

    return res.status(200).send("Check your mail to reset password.");

});

router.put("/reset-password/:token", async (req, res) => {
    
    const {error:passwordError} = validateRequestBody(null,null,null,req.body)
    if (passwordError) return res.status(400).send(passwordError.details[0].message);

    const clientWithEmailAndToken = await User.findOne({
         resetPasswordToken: req.params.token,
          resetPasswordTokenExpires: { $gt: Date.now() } });

    if (!clientWithEmailAndToken) return res.status(404)
    .send("User with token not found or password link has expired.");

    clientWithEmailAndToken.password = await generateHashedPassword(req.body.password);
    clientWithEmailAndToken.resetPasswordToken = null;
    clientWithEmailAndToken.resetPasswordExpires = null;

    await clientWithEmailAndToken.save();

    return res.status(200).send("Password successfully updated!");

});

router.get("/new/profile",userAuth,async(req,res)=>{
if(req.user){
    return res.status(200).send({user:req.user})
}
})

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "https://yaarnboxmax-live.d3bio66jg7exa7.amplifyapp.com"); // update to match the domain you will make the request from
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
  });
  
  app.get('/', function(req, res, next) {
    // Handle the get for this route
  });
  
  app.post('/', function(req, res, next) {
   // Handle the post for this route
  });


module.exports = router;