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
const { Survey } = require("../models/survey");
const { Questionnaire } = require("../models/questionnaire");
const { Trivia } = require("../models/trivia");
//const Room = require("../models/room")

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
 const participant = _.pick(req.user,["industry"])
        return res.status(200).send({participantId:req.user._id,user,...participant})
    }
})  

router.get("/join-room/:roomId",participantAuth,async(req,res)=>{
const room = await Room.findById(req.params.roomId);
if (room){
   return res.status(200).send({roomExists:true})
}
return res.status(404).send('Room not found!')
})


router.put("/edit-profile", participantAuth, async(req,res)=>{
    const {industry,name,email} = req.body;
    const {error} =validateNewParticipant(null,{industry,name,email})
    if(error) return res.status(400).send(error.details[0].message)

    if(email){
        const user = await User.findById(req.user.user._id)
        if(user.email !== email){
        const message = "Email has already been registered to another user!"
        const emailRegistered = await User.findOne({email})
        if(emailRegistered){
        if(emailRegistered.accountType==="participant") return res.status(409).send(message)
        if(emailRegistered.accountType==="client") return res.status(409).send(message)
        }else{
        user.email=email;
        await user.save()
        }
        }
        }


        if(name){
            const user = await User.findById(req.user.user._id)
            user.name=name
            await user.save() 
        }

const participant = await ParticipantUser.findByIdAndUpdate(req.user._id,req.body,{new:true}).populate("user",["-password"])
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
        title: existingProject.title,
        goal: existingProject.goal,
        researchType: existingProject.researchType,
    })

    await newParticipantProject.save();

    return res.status(200).send(newParticipantProject);
})

router.get("/all-projects", participantAuth, async(req, res) => {
    const projectsForParticipant = await ParticipantProjects.find({ participant: req.user._id }).sort({ createdAt: 'desc' });

    return res.status(200).send(projectsForParticipant);
})

router.get("/projects/:projectId/all-surveys", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const surveys = await Survey.aggregate([
        { 
            $match: { project: existingProject._id }
        }, 
        { 
            $lookup: {
                from: "survey-questions",
                localField: "_id",
                foreignField: "surveyId",
                as: "questions",
            }
        },
    ]);

    return res.status(200).send(surveys);
})

router.get("/projects/:projectId/all-questionnaires", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const questionnaires = await Questionnaire.aggregate([
        { 
            $match: { project: existingProject._id }
        }, 
        { 
            $lookup: {
                from: "survey-questionnaire-questions",
                localField: "_id",
                foreignField: "questionnaireId",
                as: "questions",
            }
        },
    ]);

    return res.status(200).send(questionnaires);
})
router.get("/projects/:projectId/all-polls", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const polls = await Survey.aggregate([
        { 
            $match: { project: existingProject._id }
        }, 
        { 
            $lookup: {
                from: "survey-poll-choices",
                localField: "_id",
                foreignField: "poll_id",
                as: "polls",
            }
        },
    ]);

    return res.status(200).send(polls);
})

router.get("/projects/:projectId/all-trivias", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const trivias = await Trivia.aggregate([
        { 
            $match: { project: existingProject._id }
        },
        {
            $unset: "answers",
        },
        { 
            $lookup: {
                from: "survey-trivia-questions",
                localField: "_id",
                foreignField: "trivia_id",
                as: "questions",
            }
        },
    ]);

    return res.status(200).send(trivias);
})

router.post("/projects/:projectId/submit-response", participantAuth, async (req, res) => {
    return res.status(200).send("in development")
})


router.get("/get-room-details/:roomId",participantAuth,async(req,res)=>{
    const room = await Room.findById(req.params.roomId).populate("project");

    if(room)  return res.status(200).send(room)
    else return res.status(400).send("Room not found!")
})
module.exports = router;