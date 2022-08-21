const express = require("express");
const router = express.Router();
const Admin = require("../models/admin")
const {validateRequestBody, generateHashedPassword,generateAuthToken} =  require("../utils/user")
const bcrypt = require("bcrypt");
const {adminAuth} = require("../middlewares/auth");
const _ = require("lodash")


const requiredProperty = ["_id","name","email"]

router.post("/signup", async(req,res)=>{
    const {error} = validateRequestBody(req.body,null,null,null)
    if (error) return res.status(400).send(error.details[0].message);

let user = await Admin.findOne({email:req.body.email})
if(user) return res.status(400).send("Email already registered!")

     user = new Admin(_.pick(req.body,["name","email","password"]))

    user.password = await generateHashedPassword(user.password)
    await user.save();

    return res.status(201).send(_.pick(user,requiredProperty))
})

router.post("/login",async (req,res)=>{
    const {error} = validateRequestBody(null,req.body,null,null)
    if (error) return res.status(400).send(error.details[0].message);

    const user = await Admin.findOne({email: req.body.email});
    if(!user) return res.status(404).send("User not found!")

    const validPassword = await bcrypt.compare(req.body.password, user.password);
  if (!validPassword) return res.status(400).send("Invalid email or password");

  const token = generateAuthToken(user._id,user.accountType,process.env.ADMIN_KEY,user.accountConfigured)
  return res
  .header("auth-token", token)
  .header("access-control-expose-headers", "auth-token")
  .status(200)
  .send(_.pick(user,requiredProperty))
})


router.get("/profile", adminAuth, async(req,res)=>{
    if(req.user){
        return res.status(200).send(_.pick(req.user,requiredProperty))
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