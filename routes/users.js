const express = require("express");
const router = express.Router();
const User = require("../models/user");
const {validateRequestBody, generateHashedPassword,generateAuthToken}  = require("../utils/user")
const _ = require("lodash");

router.post("/signup",async(req,res)=>{
    const { error } = validateRequestBody(req.body,null,null);
    if (error) return res.status(400).send(error.details[0].message);
  
    //checks if user already exists
    let user = await User.findOne({email: req.body.email});
    if (user) return res.status(400).send("User already Registered !");
  
    //all values of req.body sent to DB
    user = new User(_.pick(req.body, ["name", "email", "password"]));
  
    //hashing passwords
    user.password = await generateHashedPassword(user.password);
  
    await user.save();
    return res.status(200).send("Account created successfully!")
})

router.post("/login",async(req,res)=>{
    const { error } = validateRequestBody(null,req.body,null);
    if (error) return res.status(400).send(error.details[0].message);

    const user = await User.findOne({email: req.body.email}).select("-password");
if(!user) return res.status(404).send("User not found!")
else{
    //returns user's JWT
const token = generateAuthToken(user._id,user.accountType,process.env.PARTICIPANT_USER,user.accountConfigured);

return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(201)
  .send(user)
}
})

router.get("/verify-account/:verificationCode", async (req, res) => {

    const existingClientWithToken = await User.findOne({ verificationCode: req.params.verificationCode });

    if (!existingClientWithToken) return res.status(404).send("Invalid token provided or user with token not found");

    existingClientWithToken.verificationCode = null;
    existingClientWithToken.accountVerified = true;

    await existingClientWithToken.save();

    return res.status(200).send("Successfully verified account!");

});

router.put("/reset-password/:userEmail", async (req, res) => {

    const {error} = validateRequestBody(null,null,req.params.userEmail);

    if (error) return res.status(400).send(error.details[0].message);

    const existingClient = await User.findOne({ email: req.params.userEmail});

    if (!existingClient) return res.status(404).send("Email not registered.");

    existingClient.resetPasswordToken = generatePasswordResetToken().token;
    existingClient.resetPasswordExpires = generatePasswordResetToken().expires;

    await existingClient.save();

    return res.status(200).send("Check your mail to reset password.");

});

router.post("/reset-password/:email/:token", async (req, res) => {
    
    const validClientDetails = validateClient({ user: { email: req.params.email, password: req.body.password } });

    if (validClientDetails.error) return res.status(400).send(validClientDetails.error.details[0].message);
    
    const clientWithEmailAndToken = await User.findOne({ email: req.params.email,
         resetPasswordToken: req.params.token,
          resetPasswordTokenExpires: { $gt: Date.now() } });

    if (!clientWithEmailAndToken) return res.status(404)
    .send("User with token not found or password link has expired.");

    clientWithEmailAndToken.password = await generateHashedPassword(validClientDetails.value.password);
    clientWithEmailAndToken.resetPasswordToken = null;
    clientWithEmailAndToken.resetPasswordExpires = null;

    await clientWithEmailAndToken.save();

    return res.status(200).send("Password successfully updated!");

});