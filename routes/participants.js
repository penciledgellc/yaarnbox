const express = require("express");
const router = express.Router();
const {User:ParticipantUser,validateNewParticipant} = require("../models/participant");
const {generateAuthToken} = require("../utils/user")
const User = require("../models/user");
const { participantAuth,userAuth } = require("../middlewares/auth");
const _ = require("lodash");

//accessible only to newly created user
router.post("/signup", userAuth, async(req, res) => {
    const {error} = validateNewParticipant(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const {ageGroup,language,country,state,profession,gender} = req.body;

// await User.findByIdAndUpdate(req.user._id,{
//     accountConfigured:true,
//     accountType:"participant"
// },{new:true})
const user = await User.findById(req.user._id);
user.accountConfigured=true;
user.accountType="participant";
await user.save()

await new ParticipantUser({
       user:req.user._id,
       ageGroup,
       language,
       country,
       state,
       profession,
       gender,
}).save()



//returns user's JWT
const token = generateAuthToken(user._id,user.accountType,process.env.PARTICIPANT_KEY,user.accountConfigured);

return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(201)
  .send("Account setup successfully!")
});

//accessible only to exsiting user
router.get("/profile", participantAuth, async(req, res) => {
    if(req.user){
 const user = _.pick(req.user.user,["_id","name","email","accountType","accountConfigured","accountVerified"])
        return res.status(200).send({participantId:req.user._id,user})
    }
})



module.exports = router;