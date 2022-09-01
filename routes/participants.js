const express = require("express");
const router = express.Router();
const {User:ParticipantUser,validateNewParticipant} = require("../models/participant");
const {generateAuthToken,uploadFile,deleteUploadedFile,deleteFile} = require("../utils/user")
const User = require("../models/user");
const { participantAuth,userAuth } = require("../middlewares/auth");
const _ = require("lodash");
const upload = require("../middlewares/upload")
const Room = require("../models/room");
const RoomParticipant = require("../models/roomParticipants");

//accessible only to newly created user
router.post("/signup", userAuth, async(req, res) => {
    const {error} = validateNewParticipant(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const {dateOfBirth,language,country,state,skills} = req.body;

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
       dateOfBirth,
       language,
       country,
       state,
       skills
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

router.get("/join-room/:roomId",async(req,res)=>{
const meeting = await Room.findById(req.params.roomId);
if (meeting){
    // const roomParticipants = await RoomParticipant.find({roomId:req.params.roomId})
    // if(roomParticipants){
    //     return res.status(200).send({roomExists:true,roomFull:false})
    // }
        
    // const checkUser = await Room.findById({room:req.params.roomId,user:req.user.user._id})
    // if(checkUser){
    //     return res.status(200).send({roomExists:true,roomFull:false})
    // }
    // await new RoomParticipant({room:req.params.roomId,user:req.user.user._id}).save();
    return res.status(200).send({roomExists:true,roomFull:false})
}
return res.status(404).send({roomExists:false})
})


router.put("/edit-participant", participantAuth, async(req,res)=>{
    const {error} =validateNewParticipant(req.body)
    if(error) return res.status(400).send(error.details[0].message)

const participant = await ParticipantUser.findByIdAndUpdate(req.user._id,req.body,{new:true})
return res.status(201).send(participant);
})

router.put("/edit-image",[participantAuth, upload.single('logo')],async(req,res)=>{
    const participant = await ParticipantUser.findById(req.user._id);
    if(!req.file) return res.status(400).send('Please upload a file!')
    if(participant.image){
        deleteUploadedFile(user.image_id)
        const {Key,Location} = await uploadFile(req.file.path)
        participant.image=req.file.filename
        participant.image_id=Key
        participant.image_url=Location
        await client.save()
        await deleteFile(req.file.filename)
        return res.status(200).send("Successfully uploaded file!")
    }else{
        const {Key,Location} = await uploadFile(req.file.path)
        participant.image=req.file.filename
        participant.image_id=Key
        participant.image_url=Location
        await client.save()
        await deleteFile(req.file.filename)
        return res.status(200).send("Successfully uploaded file!")
    }
    })


module.exports = router;