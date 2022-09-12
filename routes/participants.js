const express = require("express");
const router = express.Router();
const {User:ParticipantUser,validateNewParticipant} = require("../models/participant");
const {generateAuthToken,uploadFile,deleteUploadedFile,deleteFile, isMongooseIdValid} = require("../utils/user")
const User = require("../models/user");
const { participantAuth,userAuth } = require("../middlewares/auth");
const _ = require("lodash");
const upload = require("../middlewares/upload")
const Room = require("../models/room");
const RoomParticipant = require("../models/roomParticipants");
const DirectMessage = require('../models/directMessage');
const { ParticipantProjects } = require("../models/participantProjects");
const { Project } = require("../models/project");
const { default: mongoose } = require("mongoose");

//accessible only to newly created user
router.post("/signup", userAuth, async(req, res) => {
    const {error} = validateNewParticipant(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const {ageGroup,language,country,state,industry,gender} = req.body;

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
       industry,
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

router.get("/join-room/:roomId",participantAuth,async(req,res)=>{
const room = await Room.findById(req.params.roomId);
if (room){
   return res.status(200).send({roomExists:true})
}
return res.status(404).send('Room not found!')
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


    router.get("/direct-message/:roomId/:otherUser",participantAuth,async(req,res)=>{
        const user = await RoomParticipant.findOne({user:req.user.user._id,room:req.params.roomId});
        if(!user) return;
        const message = await DirectMessage.find({sender:user._id,receiver:otherUser,room:req.params.roomId})
        if(message) return res.status(200).send(message)
    })

router.post("/add-project/:projectId", participantAuth, async (req, res) => {

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findById(req.params.projectId);

    if (!existingProject) return res.status(404).send("No project found");

    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user.user._id, project: existingProject._id });

    if (existingParticipantProject) return res.status(409).send("Already joined project.");

    const newParticipantProject = new ParticipantProjects({
        participant: req.user.user._id,
        project: existingProject._id,
    })

    await newParticipantProject.save();

    return res.status(200).send(existingProject);
})

router.get("/all-projects", participantAuth, async(req, res) => {
    const allProjects = await Project.aggregate([
        { 
            $match: { }
        }, 
        { 
            $lookup: {
                from: "participant-projects",
                localField: "_id",
                foreignField: "project",
                as: "foundProjects",
            }
        },
    ]);

    let projectsForParticipant = allProjects.filter(project => project.foundProjects.length > 0 ).filter(project => project.foundProjects.find(project => project.participant.toString() === req.user.user._id.toString()));
    projectsForParticipant = projectsForParticipant.map(({ foundProjects, ...remainingProps }) => remainingProps);

    return res.status(200).send(projectsForParticipant);
})

module.exports = router;