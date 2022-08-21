const express = require("express");
const router = express.Router();
const {User:ParticipantUser} = require("../models/participant");
const {generateAuthToken} = require("../utils/user")
const User = require("../models/user");
const { participantAuth,userAuth } = require("../middlewares/auth");
const _ = require("lodash");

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
const token = generateAuthToken(req.user._id,req.user.accountType,process.env.PARTICIPANT_KEY,req.user.accountConfigured);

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

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "yaarnboxmax-live.d3bio66jg7exa7.amplifyapp.com"); // update to match the domain you will make the request from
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