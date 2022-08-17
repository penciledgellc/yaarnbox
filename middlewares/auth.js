const jwt = require("jsonwebtoken");
const { User:ParticipantUser } = require("../models/participant");
const { User:ClientUser } = require("../models/client");
const User = require("../models/user");

async function userAuth(req,res,next){
    const token = req.header("auth-token");
    if(!token){
     return res.status(401).send("Access denied. No token provided");
    }else{
        try{
const decoded = jwt.verify(token,`${process.env.PRIVATE_KEY}_${process.env.USER_KEY}`)
const user = await User.findOne({_id:decoded.id,accountType:"new",accountConfigured:false,accountVerified:false}).select("-password")
if (!user) return res.status(404).send("User not found !")
req.user=user;
next()
        }catch(ex){
            console.log(ex)
            return res.status(401).send("Not authorized !") 
        }
    }
}

 async function participantAuth(req, res, next){
    const token = req.header("auth-token");
    if(!token){
     return res.status(401).send("Access denied. No token provided");
    }else{
        try{
const decoded = jwt.verify(token,`${process.env.PRIVATE_KEY}_${process.env.PARTICIPANT_KEY}`)
const user = await ParticipantUser.findOne({user:decoded.id}).select("-password").populate("user")
if (!user) return res.status(404).send("User not found !")
req.user=user;
next()
        }catch(ex){
            console.log(ex)
            return res.status(401).send("Not authorized !") 
        }
    }
}

async function clientAuth(req, res, next){
    const token = req.header("auth-token");
    if(!token){
     return res.status(401).send("Access denied. No token provided");
    }else{
        try{
const decoded = jwt.verify(token,`${process.env.PRIVATE_KEY}_${process.env.CLIENT_KEY}`)
const user = await ClientUser.findOne({user:decoded.id}).select("-password").populate("user")
if (!user) return res.status(404).send("User not found !")
req.user=user;
next()
        }catch(ex){
            console.log(ex)
            return res.status(401).send("Not authorized !") 
        }
    }
}


module.exports = {
 clientAuth,
 participantAuth,
 userAuth
}

