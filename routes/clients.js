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

    // await User.findByIdAndUpdate(req.user._id,{
    // accountConfigured:true,
    // accountType:"client"
    // },{new:true})
    const user = await User.findById(req.user._id);
    user.accountConfigured=true;
    user.accountType="client";
    await user.save()

await new Client({
    companyName,
       companyType,
       country,
       state, 
       userRole,
       user:req.user._id
}).save()

//returns user's JWT
const token = generateAuthToken(user._id,user.accountType,process.env.CLIENT_KEY,user.accountConfigured);

return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(201)
  .send("Account setup successfully!")
});


router.get("/profile", clientAuth, async(req, res) => {
    if(req.user){
        const user = _.pick(req.user.user,["_id","name","email","accountType","accountConfigured","accountVerified"])
        console.log(req.user)
        return res.status(200).send({clientId:req.user._id,user,
            companyName:req.user.companyName,companyType:req.user.companyType,
            country:req.user.country,state:req.user.state,userRole:req.user.userRole})
        // return res.status(200).send({
        //     _id:req.user._id,
        //     name:req.user.name,
        //     email:req.user.email,
            
        // })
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