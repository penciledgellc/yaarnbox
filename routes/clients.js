const express = require("express");
const router = express.Router();
const { clientAuth,userAuth } = require("../middlewares/auth");
const { validateNewClient,User:Client} = require("../models/client");
const User = require("../models/user");
const {generateAuthToken} = require("../utils/user")
const _ = require("lodash")

router.post("/signup", userAuth, async(req, res) => {
    const {error} = validateNewClient(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    
    const {companyName,companyType,country,state,userRole} = req.body;

    await User.findByAndUpdate(req.user._id,{
    accountConfigured:true,
    accountType:"client"
    },{new:true})

await new Client({
    companyName,
       companyType,
       country,
       state, 
       userRole,
       user:req.user._id
}).save()

//returns user's JWT
const token = generateAuthToken(req.user._id,req.user.accountType,process.env.CLIENT_KEY,req.user.accountConfigured);

return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(201)
  .send("Account setup successfully!")
});


router.get("/profile", clientAuth, async(req, res) => {
    if(req.user){
        const user = _.pick(req.user.user,["_id","name","email","accountType","accountConfigured","accountVerified"])
        return res.status(200).send({clientId:req.user._id,user})
        // return res.status(200).send({
        //     _id:req.user._id,
        //     name:req.user.name,
        //     email:req.user.email,
            
        // })
    }
})



module.exports = router;