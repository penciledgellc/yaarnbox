const express = require("express");
const router = express.Router();
const User = require("../models/user");
const {User:ParticipantUser} = require("../models/participants");
const {generateAuthToken} = require("../utils/user")
const User = require("../models/user");
const { participantAuth,userAuth } = require("../middlewares/auth");


//accessible only to newly created user
router.post("/signup", userAuth, async(req, res) => {
await new ParticipantUser({
       user:req.user._id
}).save()

await User.findByIdAndUpdate(req.user._id,{
    accountConfigured:true,
    accountType:"participant"
},{new:true})

//returns user's JWT
const token = generateAuthToken(req.user._id,req.user.accountType,process.env.PARTICIPANT_USER,user.accountConfigured);

return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(201)
  .send("Account setup successfully!")
});

//accessible only to exsiting user
router.get("/profile", participantAuth, async(req, res) => {
    if(req.user){
        return res.status(200).send(req.user)
    }
})