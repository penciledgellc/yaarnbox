const express = require("express");
const router = express.Router();
const { clientAuth } = require("../middlewares/auth");
const { validateNewClient,User:Client} = require("../models/client");
const User = require("../models/user");

router.post("/signup/:userEmail", async(req, res) => {
    const {error} = validateNewClient(req.body);
    if (error) return res.status(400).send(error.details[0].message);

const user = await User.findByOne({email:req.params.userEmail});

if(user && user.accountVerified && user.accountType==="new"){
    const {companyName,companyType,country,state,userRole} = req.body;
await new Client({
    companyName,
       companyType,
       country,
       state, 
       userRole,
       user:user._id
}).save()
return res.status(201).send("Account setup was successful!")
}else{
    return res.status(404).send("User not found!")
}
});


router.get("/profile", clientAuth, async(req, res) => {
    if(req.user){
        return res.status(200).send(req.user)
    }
})



module.exports = router;