const express = require("express");
const router = express.Router();
const {User:ParticipantUser,validateNewParticipant} = require("../models/participant");
const {generateAuthToken,uploadFile,deleteUploadedFile,deleteFile, isMongooseIdValid, getAirtime} = require("../utils/user")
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
const { Poll } = require("../models/poll");
const { ParticipantQuantitativeActivity, validateParticipantQuantitativeActivity, validateExternalParticipantQuantitativeActivity } = require("../models/participantQuantitativeActivity");
const { quantitativeResearchTypes } = require("../utils/quantitativeData");
const { PollChoice } = require("../models/pollQuestions");
const { SurveyQuestion } = require("../models/surveyQuestions");
const { QuestionnaireQuestion } = require("../models/questionnaireQuestions");
const Notification = require("../models/notification");
const { validateNewClient, User: Client } = require("../models/client");
const redeemHistory = require("../models/redeemHistory");
const Admin = require("../models/admin");
const { ParticipantQuantitativeFile, validateNewParticipantQuantitativeFile } = require("../models/participantQuantitativeFile");
const { ParticipantEarningHistory } = require("../models/participantEarningHistory");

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
 const user = _.pick(req.user.user,["_id","name","email","accountType","accountConfigured","accountVerified","points"])
 console.log(req.user)
 const participant = _.pick(req.user,["industry","image_url"])
        return res.status(200).send({participantId:req.user._id,user,...participant,image:participant.image_url})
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

router.put("/edit-image",[participantAuth, upload.single('image')],async(req,res)=>{
    const participant = await ParticipantUser.findById(req.user._id);
    if(!req.file) return res.status(400).send('Please upload a file!')
    if(participant.image){
        deleteUploadedFile(participant.image_id)
        const {secure_url,public_id  } = await uploadFile(req.file.path)
        console.log(secure_url+"\n"+public_id)
        participant.image=req.file.filename
        participant.image_id=public_id
        participant.image_url=secure_url
        await participant.save()
        await deleteFile(req.file.filename)
        const user = _.pick(req.user.user,["_id","name","email","accountType","accountConfigured","accountVerified"])
 const participantUser = _.pick(req.user,["industry"])
        return res.status(200).send({participantId:req.user._id,user,...participantUser,image:secure_url})
       // return res.status(200).send("Successfully uploaded file!")
    }else{
        const {secure_url,public_id} = await uploadFile(req.file.path)
        console.log(secure_url+"\n"+public_id)
        participant.image=req.file.filename
        participant.image_id=public_id
        participant.image_url=secure_url
        await participant.save()
        await deleteFile(req.file.filename)
        const user = _.pick(req.user.user,["_id","name","email","accountType","accountConfigured","accountVerified"])
        const participantUser = _.pick(req.user,["industry"])
               return res.status(200).send({participantId:req.user._id,user,...participantUser,image:secure_url})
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

    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: existingProject._id });

    if (existingParticipantProject) return res.status(409).send("Already joined project.");

    const newParticipantProject = new ParticipantProjects({
        participant: req.user._id,
        project: existingProject._id,
        title: existingProject.title,
        goal: existingProject.goal,
        researchType: existingProject.researchType,
    })

    if (existingProject.researchType === "qualitative") {
        newParticipantProject.startDate = existingProject.startDate
    }

    if (existingProject.researchType === "quantitative") {
        newParticipantProject.startDate = existingProject.startDate;
        newParticipantProject.endDate = existingProject.startDate;
    }

    await newParticipantProject.save();
    existingProject.participantsCount += 1;
    await existingProject.save();

    const projectOwner = await Client.findOne({user: existingProject.owner})
    if (projectOwner) {
        const notification = await new Notification({
            content: `${req.user.user.name} has joined ${existingProject.title} research project`,
            owner:  existingProject.owner,
            projectId: existingProject._id,
            type: "research-join"
        }).save()
        console.log(notification);
    }

    return res.status(200).send(newParticipantProject);
})

router.get("/all-projects", participantAuth, async(req, res) => {
    const projectsForParticipant = await ParticipantProjects.find({ participant: req.user._id }).sort({ createdAt: 'desc' });
    return res.status(200).send(projectsForParticipant);
})

router.get("/projects/:id", participantAuth, async(req, res) => {
    if (!isMongooseIdValid(req.params.id)) return res.status(400).send("Invalid project id provided");
    const foundProject = await ParticipantProjects.findOne({ participant: req.user._id, _id: req.params.id });
    if (!foundProject) return res.status(404).send("Project not found");
    return res.status(200).send(foundProject)
})


router.get("/projects/:projectId/all-surveys", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const surveys = await Survey.aggregate([
        { 
            $match: { $and: [{ project: existingProject._id }, { ownerType: "participant" }, { participantRef: req.user._id }] }
        }, 
        { 
            $lookup: {
                from: "survey-questions",
                localField: "refToClientSurveyQuestions",
                foreignField: "surveyId",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // get the surveys that the participant has already participated in
    const answeredSurveys = await ParticipantQuantitativeActivity.find({ participant: req.user._id, typeOfQuantitativeResearch: quantitativeResearchTypes.survey });
    
    surveys.forEach(survey => {
        // previous models do not have 'refToClientSurveyQuestions'
        try {
            let found = answeredSurveys.find(answeredSurvey => answeredSurvey.refToQuestion.toString() === survey.refToClientSurveyQuestions.toString())
            if (found) return survey.answered = true
        } catch (error) {
            console.log("ERR: No 'refToClientSurveyQuestions' in current model.")
        }
    })

    return res.status(200).send(surveys);
})

router.get("/projects/:projectId/all-questionnaires", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const questionnaires = await Questionnaire.aggregate([
        { 
            $match: { $and: [{ project: existingProject._id }, { ownerType: "participant" }, { participantRef: req.user._id }] }
        }, 
        { 
            $lookup: {
                from: "survey-questionnaire-questions",
                localField: "refToClientQuestionnaireQuestions",
                foreignField: "questionnaireId",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // get the questionnaires that the participant has already participated in
    const answeredQuestionnaires = await ParticipantQuantitativeActivity.find({ participant: req.user._id, typeOfQuantitativeResearch: quantitativeResearchTypes.questionnaire });
    
    questionnaires.forEach(questionnaire => {
        // previous models do not have 'refToClientQuestionnaireQuestions'
        try {
            let found = answeredQuestionnaires.find(answeredQuestionnaire => answeredQuestionnaire.refToQuestion.toString() === questionnaire.refToClientQuestionnaireQuestions.toString())
            if (found) return questionnaire.answered = true
        } catch (error) {
            console.log("ERR: No 'refToClientQuestionnaireQuestions' in current model.")
        }
    })

    return res.status(200).send(questionnaires);
})
router.get("/projects/:projectId/all-polls", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const polls = await Poll.aggregate([
        { 
            $match: { $and: [{ project: existingProject._id }, { ownerType: "participant" }, { participantRef: req.user._id }] }
        }, 
        { 
            $lookup: {
                from: "survey-poll-choices",
                localField: "refToClientPollQuestions",
                foreignField: "poll_id",
                as: "polls",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // get the polls that the participant has already participated in
    const answeredPolls = await ParticipantQuantitativeActivity.find({ participant: req.user._id, typeOfQuantitativeResearch: quantitativeResearchTypes.poll });
    
    polls.forEach(poll => {
        // previous models do not have 'refToClientPollQuestions'
        try {
            let found = answeredPolls.find(answeredPoll => answeredPoll.refToPoll.toString() === poll.refToClientPollQuestions.toString())
            if (found) return poll.answered = true
        } catch (error) {
            console.log("ERR: No 'refToClientPollQuestions' in current model.")
        }
    })

    return res.status(200).send(polls);
})

router.get("/projects/:projectId/all-trivias", participantAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    
    const existingParticipantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: req.params.projectId });

    if (!existingParticipantProject) return res.status(404).send("Not part of this project.");

    const existingProject = await Project.findById(existingParticipantProject.project);
    if(!existingProject) return res.status(404).send("No project found");

    const trivias = await Trivia.aggregate([    
        { 
            $match: { $and: [ { project: existingProject._id }, { ownerType: "participant" }, { participantRef: req.user._id } ] }
        },
        {
            $unset: "answers", 
        },
        { 
            $lookup: {
                from: "survey-trivia-questions",
                localField: "refToClientTriviaQuestions",
                foreignField: "trivia_id",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // get the trivias that the participant has already participated in
    const answeredTrivias = await ParticipantQuantitativeActivity.find({ participant: req.user._id, typeOfQuantitativeResearch: quantitativeResearchTypes.trivia });
    
    trivias.forEach(trivia => {
        // previous models do not have 'refToClientTriviaQuestions'
        try {
            let found = answeredTrivias.find(answeredTrivia => answeredTrivia.refToQuestion.toString() === trivia.refToClientTriviaQuestions.toString())
            if (found) return trivia.answered = true
        } catch(err) {
            console.log("ERR: No 'refToClientTriviaQuestions' in current model.")
        }
    })

    return res.status(200).send(trivias);
})

router.post("/projects/submit-poll/:pollId", participantAuth, async (req, res) => {
    
    if (!isMongooseIdValid(req.params.pollId)) return res.status(400).send("Invalid poll id provided");
    if (!req.body.pollOptionId) return res.status(400).send("'pollOptionId' required.");
    if (!isMongooseIdValid(req.body.pollOptionId)) return res.status(400).send("'pollOptionId' must be a valid poll option id");
    
    const existingPoll = await Poll.findOne({ _id: mongoose.Types.ObjectId(req.params.pollId), ownerType: "client"});
    
    if (!existingPoll) return res.status(404).send("Poll not found");

    const totalParticipantsThatHaveTakenThePoll = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.pollId })).length;
    
    if ((existingPoll.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenThePoll === existingPoll.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this poll has closed.")
    const participantAlreadyTookPoll = await ParticipantQuantitativeActivity.findOne({ participant: req.user._id, refToPoll: req.params.pollId });
    
    if (participantAlreadyTookPoll) return res.status(409).send("Sorry, you have already taken this poll");
    
    const validPollOption = await PollChoice.findOne({ poll_id: existingPoll._id, "_id": req.body.pollOptionId });
    if (!validPollOption) return res.status(404).send("Poll option not found");
    
    const newParticipantActivityObj = {
        typeOfQuantitativeResearch: quantitativeResearchTypes.poll,
        participant: req.user._id.toString(),
    }
    
    const validParticipantActivity = validateParticipantQuantitativeActivity({ activity: newParticipantActivityObj, validatePollActivity: true});

    if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

    newParticipantActivityObj.refToPoll = existingPoll._id;
    newParticipantActivityObj.participant = req.user._id;
    
    validPollOption.pollChoice.countFor += 1;
    await validPollOption.save();

    const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);
    await newParticipantActivity.save()

    const project = await Project.findById(existingPoll.project)
    const participantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: existingPoll.project })
    
    if (project) {
        const notification = await new Notification({
            content: `${req.user.user.name} submitted a poll in ${project.title}`,
            owner:  project.owner,
            projectId: project._id,
            type: "survey-submit"
        }).save()
        console.log(notification);
    }
    if (existingPoll.rewards) {
        const participantUser = await User.findById(req.user.user._id);
        if (!participantUser) return
        participantUser.points += existingPoll.rewards;
        await participantUser.save();

        if (participantProject) {
            participantProject.rewardsEarned += existingPoll.rewards;
            await participantProject.save();

            const newParticipantEarning = new ParticipantEarningHistory({
                participant: req.user._id,
                project: participantProject.project,
                rewardEarned: totalRewardsEarned,
            })

            await newParticipantEarning.save();
        }
    }

    return res.status(200).send("Successfully submitted poll!")
})

router.post("/projects/submit-trivia/:triviaId", participantAuth, async (req, res) => {
    
    if (!isMongooseIdValid(req.params.triviaId)) return res.status(400).send("Invalid trivia id provided");
    
    if (!req.body.answers) return res.status(400).send("'answers' required");
    
    if (!Array.isArray(req.body.answers)) return res.status(400).send("'answers' must be an array.");

    const existingTrivia = await Trivia.findOne({_id: mongoose.Types.ObjectId(req.params.triviaId), ownerType: "client"});
    
    if (!existingTrivia) return res.status(404).send("Trivia not found");

    const totalParticipantsThatHaveTakenTheTrivia = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.triviaId })).length;
    if ((existingTrivia.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenTheTrivia === existingTrivia.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this trivia has closed.")

    const participantAlreadyTookTrivia = await ParticipantQuantitativeActivity.findOne({ participant: req.user._id, refToQuestion: req.params.triviaId });
    
    if (participantAlreadyTookTrivia) return res.status(409).send("Sorry, you have already taken this trivia");
    let copyOfTriviaAnswers = existingTrivia.answers;
    const countOfCorrectAnswers = req.body.answers.map((answer, index) => {
        const foundAnswerIndex = copyOfTriviaAnswers.findIndex(foundAnswer => foundAnswer === answer);
        
        if (foundAnswerIndex === -1) return false
        copyOfTriviaAnswers.splice(foundAnswerIndex, 1);
        
        return true
    }).filter(answer => answer).length;
    
    const newParticipantActivityObj = {
        typeOfQuantitativeResearch: quantitativeResearchTypes.trivia,
        score: countOfCorrectAnswers,
        participant: req.user._id.toString(),
    }
    
    const validParticipantActivity = validateParticipantQuantitativeActivity({ activity: newParticipantActivityObj, validateTriviaActivity: true});

    if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

    newParticipantActivityObj.refToQuestion = existingTrivia._id;
    newParticipantActivityObj.participant = req.user._id;
    
    const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);

    await newParticipantActivity.save();

    const project = await Project.findById(existingTrivia.project)
    const participantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: existingTrivia.project })
    
    if (project) {
        const notification = await new Notification({
            content: `${req.user.user.name} submitted a trivia in ${project.title}`,
            owner:  project.owner,
            projectId: project._id,
            type: "survey-submit"
        }).save()
        console.log(notification);
    }
    if (existingTrivia.rewards) {
        const participantUser = await User.findById(req.user.user._id);
        
        if (!participantUser) return
        const totalRewardsEarned = countOfCorrectAnswers * existingTrivia.rewards;
        participantUser.points += totalRewardsEarned;
        await participantUser.save();

        if (participantProject) {
            participantProject.rewardsEarned += totalRewardsEarned;
            await participantProject.save();

            const newParticipantEarning = new ParticipantEarningHistory({
                participant: req.user._id,
                project: participantProject.project,
                rewardEarned: totalRewardsEarned,
            })

            await newParticipantEarning.save();
        }
    }

    return res.status(200).send("Successfully submitted trivia!")
})

router.post("/projects/submit-questionnaire/:questionnaireId", [participantAuth, upload.fields([{name: 'imageData[]', maxCount: 100}, { name: 'videoData[]', maxCount: 100 }, { name: 'audioData[]', maxCount: 100 }])], async (req, res) => {
    
    if (!isMongooseIdValid(req.params.questionnaireId)) return res.status(400).send("Invalid questionnaire id provided");
    
    if (!req.body.questions) return res.status(400).send("'questions' required");
    if (!req.body.answers && !req.files) return res.status(400).send("'answers' required");

    if (!Array.isArray(req.body.questions)) return res.status(400).send("'questions' must be an array.");
    if (!Array.isArray(req.body.answers)) return res.status(400).send("'answers' must be an array.");

    const existingQuestionnaire = await Questionnaire.findOne({ _id: mongoose.Types.ObjectId(req.params.questionnaireId), ownerType: "client" });
    
    if (!existingQuestionnaire) return res.status(404).send("Questionnaire not found");

    const totalParticipantsThatHaveTakenTheQuestioonaire = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.questionnaireId })).length;
    if ((existingQuestionnaire.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenTheQuestioonaire === existingQuestionnaire.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this questionnaire has closed.")

    const participantAlreadyTookQuestionnaire = await ParticipantQuantitativeActivity.findOne({ participant: req.user._id, refToQuestion: req.params.questionnaireId });
    
    if (participantAlreadyTookQuestionnaire) return res.status(409).send("Sorry, you have already taken this questionnaire");
    
    const questionnaireQuestions = await QuestionnaireQuestion.find({ questionnaireId: existingQuestionnaire._id })
    const isEveryQuestionValid = req.body.questions.every(question => questionnaireQuestions.find(questionnaireQuestion => questionnaireQuestion._id.toString() === question));
    
    if (!isEveryQuestionValid) return res.status(400).send("Every question in 'questions' must be a valid questionnaire question id");

    const newParticipantActivityObj = {
        questions: req.body.questions,
        answers: req.body.answers,
        typeOfQuantitativeResearch: quantitativeResearchTypes.questionnaire,
        participant: req.user._id.toString(),
    }

    const validParticipantActivity = validateParticipantQuantitativeActivity({ activity: newParticipantActivityObj });

    if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

    const passedAnswers = await Promise.all(req.body.answers.map(async (answer, index) => {
        try {
            const answerWithFile = JSON.parse(answer);
            let isAudioFile = false;
            let isImageFile = false;
            let isVideoFile = false;
            
            if (req.files["audioData[]"]) isAudioFile = req.files["audioData[]"].find(file => file.originalname === answerWithFile.fileName);
            if (req.files["imageData[]"]) isImageFile = req.files["imageData[]"].find(file => file.originalname === answerWithFile.fileName);
            if (req.files["videoData[]"]) isVideoFile = req.files["videoData[]"].find(file => file.originalname === answerWithFile.fileName);
            
            if (isAudioFile) {
                const { secure_url, public_id } = await uploadFile(isAudioFile.path)
                const newFileObj = {
                    typeOfFile: "audio",
                    fileName: isAudioFile.filename,
                    fileId: public_id,
                    fileUrl: secure_url,
                    question: req.body.questions[index]
                }

                const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                if (newValidParticipantFile.error) return;

                await deleteFile(isAudioFile.filename);
                const newFile = new ParticipantQuantitativeFile(newFileObj);
                await newFile.save();

                return newFile._id.toString();
            }
            
            if (isImageFile) {
                const { secure_url, public_id } = await uploadFile(isImageFile.path)
                const newFileObj = {
                    typeOfFile: "image",
                    fileName: isImageFile.filename,
                    fileId: public_id,
                    fileUrl: secure_url,
                    question: req.body.questions[index]
                }

                const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                if (newValidParticipantFile.error) return;

                await deleteFile(isImageFile.filename);
                const newFile = new ParticipantQuantitativeFile(newFileObj);
                await newFile.save();

                return newFile._id.toString();
            }
            
            if (isVideoFile) {
                const { secure_url, public_id } = await uploadFile(isVideoFile.path)
                const newFileObj = {
                    typeOfFile: "video",
                    fileName: isVideoFile.filename,
                    fileId: public_id,
                    fileUrl: secure_url,
                    question: req.body.questions[index]
                }

                const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                if (newValidParticipantFile.error) return;

                await deleteFile(isVideoFile.filename);
                const newFile = new ParticipantQuantitativeFile(newFileObj);
                await newFile.save();

                return newFile._id.toString();
            }
        } catch (error) {
            console.log("INFO: Not a file")
            return answer
        }
    }))

    newParticipantActivityObj.answers = passedAnswers;
    newParticipantActivityObj.refToQuestion = existingQuestionnaire._id;
    newParticipantActivityObj.participant = req.user._id;
    
    const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);

    await newParticipantActivity.save();

    const project = await Project.findById(existingQuestionnaire.project)
    const participantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: existingQuestionnaire.project })
    
    if (project) {
        const notification = await new Notification({
            content: `${req.user.user.name} submitted a questionnaire in ${project.title}`,
            owner:  project.owner,
            projectId: project._id,
            type: "survey-submit"
        }).save()
        console.log(notification);
    }
    if (existingQuestionnaire.duration) {
        const participantUser = await User.findById(req.user.user._id);
        
        if (!participantUser) return
        let totalRewardsEarned = 0;

        if (existingQuestionnaire.duration === "0 - 20") totalRewardsEarned = 20;
        if (existingQuestionnaire.duration === "20 - 40") totalRewardsEarned = 40;
        if (existingQuestionnaire.duration === "40 - 60") totalRewardsEarned = 60;
        
        participantUser.points += totalRewardsEarned;
        await participantUser.save();

        if (participantProject) {
            participantProject.rewardsEarned += totalRewardsEarned;
            await participantProject.save();

            const newParticipantEarning = new ParticipantEarningHistory({
                participant: req.user._id,
                project: participantProject.project,
                rewardEarned: totalRewardsEarned,
            })

            await newParticipantEarning.save();
        }
    }

    return res.status(200).send("Successfully submitted questionnaire!")
})

router.post("/projects/submit-survey/:surveyId", [participantAuth, upload.fields([{name: 'imageData[]', maxCount: 100}, { name: 'videoData[]', maxCount: 100 }, { name: 'audioData[]', maxCount: 100 }])], async (req, res) => {
    
    if (!isMongooseIdValid(req.params.surveyId)) return res.status(400).send("Invalid survey id provided");
    
    if (!req.body.questions) return res.status(400).send("'questions' required");
    if (!req.body.answers && !req.files) return res.status(400).send("'answers' required");

    if (!Array.isArray(req.body.questions)) return res.status(400).send("'questions' must be an array.");
    if ((Object.keys(req.files).length < 1 && !Array.isArray(req.body.answers)) && (!Array.isArray(req.files['imageData[]']) || !Array.isArray(req.files['audioData[]']) || !Array.isArray(req.files['videoData[]']))) return res.status(400).send("'answers' must be an array.");

    const existingSurvey = await Survey.findOne({ _id: mongoose.Types.ObjectId(req.params.surveyId), ownerType: "client"});
    
    if (!existingSurvey) return res.status(404).send("Survey not found");

    const totalParticipantsThatHaveTakenTheSurvey = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.surveyId })).length;
    if ((existingSurvey.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenTheSurvey === existingSurvey.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this survey has closed.")

    const participantAlreadyTookSurvey = await ParticipantQuantitativeActivity.findOne({ participant: req.user._id, refToQuestion: req.params.surveyId });
    
    if (participantAlreadyTookSurvey) return res.status(409).send("Sorry, you have already taken this survey");

    const surveyQuestions = await SurveyQuestion.find({ surveyId: existingSurvey._id });

    const isEveryQuestionValid = req.body.questions.every(question => surveyQuestions.find(surveyQuestion => surveyQuestion._id.toString() === question));
    
    if (!isEveryQuestionValid) return res.status(400).send("Every question in 'questions' must be a valid survey question id");

    const newParticipantActivityObj = {
        questions: req.body.questions,
        answers: req.body.answers,
        typeOfQuantitativeResearch: quantitativeResearchTypes.survey,
        participant: req.user._id.toString(),
    }

    const validParticipantActivity = validateParticipantQuantitativeActivity({ activity: newParticipantActivityObj });

    if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

    const passedAnswers = await Promise.all(req.body.answers.map(async (answer, index) => {
        try {
            const answerWithFile = JSON.parse(answer);
            let isAudioFile = false;
            let isImageFile = false;
            let isVideoFile = false;
            
            if (req.files["audioData[]"]) isAudioFile = req.files["audioData[]"].find(file => file.originalname === answerWithFile.fileName);
            if (req.files["imageData[]"]) isImageFile = req.files["imageData[]"].find(file => file.originalname === answerWithFile.fileName);
            if (req.files["videoData[]"]) isVideoFile = req.files["videoData[]"].find(file => file.originalname === answerWithFile.fileName);
            
            if (isAudioFile) {
                const { secure_url, public_id } = await uploadFile(isAudioFile.path)
                const newFileObj = {
                    typeOfFile: "audio",
                    fileName: isAudioFile.filename,
                    fileId: public_id,
                    fileUrl: secure_url,
                    question: req.body.questions[index]
                }

                const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                if (newValidParticipantFile.error) return;

                await deleteFile(isAudioFile.filename);
                const newFile = new ParticipantQuantitativeFile(newFileObj);
                await newFile.save();

                return newFile._id.toString();
            }
            
            if (isImageFile) {
                const { secure_url, public_id } = await uploadFile(isImageFile.path)
                const newFileObj = {
                    typeOfFile: "image",
                    fileName: isImageFile.filename,
                    fileId: public_id,
                    fileUrl: secure_url,
                    question: req.body.questions[index]
                }

                const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                if (newValidParticipantFile.error) return;

                await deleteFile(isImageFile.filename);
                const newFile = new ParticipantQuantitativeFile(newFileObj);
                await newFile.save();

                return newFile._id.toString();
            }
            
            if (isVideoFile) {
                const { secure_url, public_id } = await uploadFile(isVideoFile.path)
                const newFileObj = {
                    typeOfFile: "video",
                    fileName: isVideoFile.filename,
                    fileId: public_id,
                    fileUrl: secure_url,
                    question: req.body.questions[index]
                }

                const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                if (newValidParticipantFile.error) return;

                await deleteFile(isVideoFile.filename);
                const newFile = new ParticipantQuantitativeFile(newFileObj);
                await newFile.save();

                return newFile._id.toString();
            }
        } catch (error) {
            console.log("INFO: Not a file")
            return answer
        }
    }))

    newParticipantActivityObj.answers = passedAnswers;
    newParticipantActivityObj.refToQuestion = existingSurvey._id;
    newParticipantActivityObj.participant = req.user._id;
    
    const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);

    await newParticipantActivity.save();

    const project = await Project.findById(existingSurvey.project)
    const participantProject = await ParticipantProjects.findOne({ participant: req.user._id, project: existingSurvey.project })
    if (project) {
        const notification = await new Notification({
            content: `${req.user.user.name} submitted a survey in ${project.title}`,
            owner:  project.owner,
            projectId: project._id,
            type: "survey-submit"
        }).save()
        console.log(notification);
    }
    if (existingSurvey.duration) {
        const participantUser = await User.findById(req.user.user._id);
        
        if (!participantUser) return
        let totalRewardsEarned = 0;

        if (existingSurvey.duration === "0 - 20") totalRewardsEarned = 20;
        if (existingSurvey.duration === "20 - 40") totalRewardsEarned = 40;
        if (existingSurvey.duration === "40 - 60") totalRewardsEarned = 60;
        
        participantUser.points += totalRewardsEarned;
        await participantUser.save();

        if (participantProject) {
            participantProject.rewardsEarned += totalRewardsEarned;
            await participantProject.save();

            const newParticipantEarning = new ParticipantEarningHistory({
                participant: req.user._id,
                project: participantProject.project,
                rewardEarned: totalRewardsEarned,
            })

            await newParticipantEarning.save();
        }
    }

    return res.status(200).send("Successfully submitted survey!")
})


router.get("/get-room-details/:roomId",participantAuth,async(req,res)=>{
    const room = await Room.findById(req.params.roomId).populate("project");

    if(room)  return res.status(200).send(room)
    else return res.status(400).send("Room not found!")
})

router.get("/external/projects/:projectId/:quanType/:itemId", async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");
    if (!isMongooseIdValid(req.params.itemId)) return res.status(400).send("Invalid research item id provided");
    if(!Object.keys(quantitativeResearchTypes).includes(req.params.quanType)) return res.status(400).send("'quanType' must be one of ('survey', 'trivia', 'questionnaire', 'poll')");
    
    if (req.params.quanType === "survey") {

        const existingProject = await Project.findById(req.params.projectId);
        if (!existingProject) return res.status(404).send("No project found");

        const matchedSurveys = await Survey.aggregate([{ 
            $match: { 
                $and: [ { project: existingProject._id }, { _id: mongoose.Types.ObjectId(req.params.itemId)}, { ownerType: "client" } ]
            }},
            { $lookup: { from: "survey-questions", localField: "_id", foreignField: "surveyId", as: "questions", } },
        ]);

        if (matchedSurveys.length === 0) return res.status(404).send("Survey not found");
        return res.status(200).send(matchedSurveys[0]);
    }

    if (req.params.quanType === "questionnaire") {

        const existingProject = await Project.findById(req.params.projectId);
        if (!existingProject) return res.status(404).send("No project found");

        const matchedQuestionnaires = await Questionnaire.aggregate([{ 
            $match: { 
                $and: [ { project: existingProject._id }, { _id: mongoose.Types.ObjectId(req.params.itemId)}, { ownerType: "client" } ]
            }},
            { $lookup: { from: "survey-questionnaire-questions", localField: "_id", foreignField: "questionnaireId", as: "questions", } },
        ]);
        
        if (matchedQuestionnaires.length === 0) return res.status(404).send("Questionnaire not found");
        return res.status(200).send(matchedQuestionnaires[0]);
    }

    if (req.params.quanType === "trivia") {

        const existingProject = await Project.findById(req.params.projectId);
        if (!existingProject) return res.status(404).send("No project found");

        const matchedTrivias = await Trivia.aggregate([{ 
            $match: { 
                $and: [ { project: existingProject._id }, { _id: mongoose.Types.ObjectId(req.params.itemId)}, { ownerType: "client" } ]
            }},
            { $unset: "answers", },
            { $lookup: { from: "survey-trivia-questions", localField: "_id", foreignField: "trivia_id", as: "questions",} },
        ]);
        
        if (matchedTrivias.length === 0) return res.status(404).send("Trivia not found");
        return res.status(200).send(matchedTrivias[0]);
    }

    if (req.params.quanType === "poll") {

        const existingProject = await Project.findById(req.params.projectId);
        if (!existingProject) return res.status(404).send("No project found");

        const matchedPolls = await Poll.aggregate([{ 
            $match: { 
                $and: [ { project: existingProject._id }, { _id: mongoose.Types.ObjectId(req.params.itemId)}, { ownerType: "client" } ]
            }},
            { $lookup: { from: "survey-poll-choices", localField: "_id", foreignField: "poll_id", as: "polls",} },
        ]);
        
        if (matchedPolls.length === 0) return res.status(404).send("Poll not found");
        return res.status(200).send(matchedPolls[0]);
    }
})

router.post("/external/projects/submit/:quanType/:itemId", upload.fields([{name: 'imageData[]', maxCount: 100}, { name: 'videoData[]', maxCount: 100 }, { name: 'audioData[]', maxCount: 100 }]), async (req, res) => {
    if (!isMongooseIdValid(req.params.itemId)) return res.status(400).send("Invalid research item id provided");
    if (!Object.keys(quantitativeResearchTypes).includes(req.params.quanType)) return res.status(400).send("'quanType' must be one of ('survey', 'trivia', 'questionnaire', 'poll')");
    
    if (!req.body.email) return res.status(400).send("'email' required.");

    if (req.params.quanType === "survey") {
        if (!req.body.questions) return res.status(400).send("'questions' required");
        if (!req.body.answers && !req.files) return res.status(400).send("'answers' required");
        if (!Array.isArray(req.body.questions)) return res.status(400).send("'questions' must be an array.");
        if (!Array.isArray(req.body.answers)) return res.status(400).send("'answers' must be an array.");
        if ((Object.keys(req.files).length < 1 && !Array.isArray(req.body.answers)) && (!Array.isArray(req.files['imageData[]']) || !Array.isArray(req.files['audioData[]']) || !Array.isArray(req.files['videoData[]']))) return res.status(400).send("'answers' must be an array.");

        const existingSurvey = await Survey.findOne({ _id: mongoose.Types.ObjectId(req.params.itemId), ownerType: "client" });
        if (!existingSurvey) return res.status(404).send("Survey not found");

        const totalParticipantsThatHaveTakenTheSurvey = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.itemId })).length;
        if ((existingSurvey.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenTheSurvey === existingSurvey.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this survey has closed.")
    
        const participantAlreadyTookSurvey = await ParticipantQuantitativeActivity.findOne({ email: req.body.email, refToQuestion: req.params.itemId });
        if (participantAlreadyTookSurvey) return res.status(409).send("Sorry, you have already taken this survey");

        const surveyQuestions = await SurveyQuestion.find({ surveyId: existingSurvey._id });

        const isEveryQuestionValid = req.body.questions.every(question => surveyQuestions.find(surveyQuestion => surveyQuestion._id.toString() === question));
        if (!isEveryQuestionValid) return res.status(400).send("Every question in 'questions' must be a valid survey question id");

        const newParticipantActivityObj = {
            questions: req.body.questions,
            typeOfQuantitativeResearch: quantitativeResearchTypes.survey,
            email: req.body.email,
        }

        const validParticipantActivity = validateExternalParticipantQuantitativeActivity({ activity: newParticipantActivityObj });
        if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

        const passedAnswers = await Promise.all(req.body.answers.map(async (answer, index) => {
            try {
                const answerWithFile = JSON.parse(answer);
                let isAudioFile = false;
                let isImageFile = false;
                let isVideoFile = false;
                
                if (req.files["audioData[]"]) isAudioFile = req.files["audioData[]"].find(file => file.originalname === answerWithFile.fileName);
                if (req.files["imageData[]"]) isImageFile = req.files["imageData[]"].find(file => file.originalname === answerWithFile.fileName);
                if (req.files["videoData[]"]) isVideoFile = req.files["videoData[]"].find(file => file.originalname === answerWithFile.fileName);
                
                if (isAudioFile) {
                    const { secure_url, public_id } = await uploadFile(isAudioFile.path)
                    const newFileObj = {
                        typeOfFile: "audio",
                        fileName: isAudioFile.filename,
                        fileId: public_id,
                        fileUrl: secure_url,
                        question: req.body.questions[index]
                    }
    
                    const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                    if (newValidParticipantFile.error) return;
    
                    await deleteFile(isAudioFile.filename);
                    const newFile = new ParticipantQuantitativeFile(newFileObj);
                    await newFile.save();
    
                    return newFile._id.toString();
                }
                
                if (isImageFile) {
                    const { secure_url, public_id } = await uploadFile(isImageFile.path)
                    const newFileObj = {
                        typeOfFile: "image",
                        fileName: isImageFile.filename,
                        fileId: public_id,
                        fileUrl: secure_url,
                        question: req.body.questions[index]
                    }
    
                    const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                    if (newValidParticipantFile.error) return;
    
                    await deleteFile(isImageFile.filename);
                    const newFile = new ParticipantQuantitativeFile(newFileObj);
                    await newFile.save();
    
                    return newFile._id.toString();
                }
                
                if (isVideoFile) {
                    const { secure_url, public_id } = await uploadFile(isVideoFile.path)
                    const newFileObj = {
                        typeOfFile: "video",
                        fileName: isVideoFile.filename,
                        fileId: public_id,
                        fileUrl: secure_url,
                        question: req.body.questions[index]
                    }
    
                    const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                    if (newValidParticipantFile.error) return;
    
                    await deleteFile(isVideoFile.filename);
                    const newFile = new ParticipantQuantitativeFile(newFileObj);
                    await newFile.save();
    
                    return newFile._id.toString();
                }
            } catch (error) {
                console.log("INFO: Not a file")
                return answer
            }
        }))

        newParticipantActivityObj.answers = passedAnswers;
        newParticipantActivityObj.refToQuestion = existingSurvey._id;
        newParticipantActivityObj.externalParticipant = true;

        const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);
        await newParticipantActivity.save();

        const project = await Project.findById(existingSurvey.project)
        if (project) {
            const notification = await new Notification({
                content: `${req.body.email} submitted a survey in ${project.title}`,
                owner:  project.owner,
                projectId: project._id,
                type: "survey-submit"
            }).save()
            console.log(notification);
        }

        return res.status(200).send("Successfully submitted survey!");
    }
    if (req.params.quanType === "questionnaire") {
        if (!req.body.questions) return res.status(400).send("'questions' required");
        if (!req.body.answers && !req.files) return res.status(400).send("'answers' required");
        if (!Array.isArray(req.body.questions)) return res.status(400).send("'questions' must be an array.");
        if (!Array.isArray(req.body.answers)) return res.status(400).send("'answers' must be an array.");
        if ((Object.keys(req.files).length < 1 && !Array.isArray(req.body.answers)) && (!Array.isArray(req.files['imageData[]']) || !Array.isArray(req.files['audioData[]']) || !Array.isArray(req.files['videoData[]']))) return res.status(400).send("'answers' must be an array.");

        const existingQuestionnaire = await Questionnaire.findOne({ _id: mongoose.Types.ObjectId(req.params.itemId), ownerType: "client"});
        if (!existingQuestionnaire) return res.status(404).send("Questionnaire not found");

        const totalParticipantsThatHaveTakenTheQuestionnaire = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.itemId })).length;
        if ((existingQuestionnaire.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenTheQuestionnaire === existingQuestionnaire.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this questionnaire has closed.")
    
        const participantAlreadyTookQuestionnaire = await ParticipantQuantitativeActivity.findOne({ email: req.body.email, refToQuestion: req.params.itemId });
        if (participantAlreadyTookQuestionnaire) return res.status(409).send("Sorry, you have already taken this questionnaire");
        
        const questionnaireQuestions = await QuestionnaireQuestion.find({ questionnaireId: existingQuestionnaire._id })
        
        const isEveryQuestionValid = req.body.questions.every(question => questionnaireQuestions.find(questionnaireQuestion => questionnaireQuestion._id.toString() === question));
        if (!isEveryQuestionValid) return res.status(400).send("Every question in 'questions' must be a valid questionnaire question id");

        const newParticipantActivityObj = {
            questions: req.body.questions,
            typeOfQuantitativeResearch: quantitativeResearchTypes.questionnaire,
            email: req.body.email,
        }

        const validParticipantActivity = validateExternalParticipantQuantitativeActivity({ activity: newParticipantActivityObj });
        if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);
        
        const passedAnswers = await Promise.all(req.body.answers.map(async (answer, index) => {
            try {
                const answerWithFile = JSON.parse(answer);
                let isAudioFile = false;
                let isImageFile = false;
                let isVideoFile = false;
                
                if (req.files["audioData[]"]) isAudioFile = req.files["audioData[]"].find(file => file.originalname === answerWithFile.fileName);
                if (req.files["imageData[]"]) isImageFile = req.files["imageData[]"].find(file => file.originalname === answerWithFile.fileName);
                if (req.files["videoData[]"]) isVideoFile = req.files["videoData[]"].find(file => file.originalname === answerWithFile.fileName);
                
                if (isAudioFile) {
                    const { secure_url, public_id } = await uploadFile(isAudioFile.path)
                    const newFileObj = {
                        typeOfFile: "audio",
                        fileName: isAudioFile.filename,
                        fileId: public_id,
                        fileUrl: secure_url,
                        question: req.body.questions[index]
                    }
    
                    const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                    if (newValidParticipantFile.error) return;
    
                    await deleteFile(isAudioFile.filename);
                    const newFile = new ParticipantQuantitativeFile(newFileObj);
                    await newFile.save();
    
                    return newFile._id.toString();
                }
                
                if (isImageFile) {
                    const { secure_url, public_id } = await uploadFile(isImageFile.path)
                    const newFileObj = {
                        typeOfFile: "image",
                        fileName: isImageFile.filename,
                        fileId: public_id,
                        fileUrl: secure_url,
                        question: req.body.questions[index]
                    }
    
                    const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                    if (newValidParticipantFile.error) return;
    
                    await deleteFile(isImageFile.filename);
                    const newFile = new ParticipantQuantitativeFile(newFileObj);
                    await newFile.save();
    
                    return newFile._id.toString();
                }
                
                if (isVideoFile) {
                    const { secure_url, public_id } = await uploadFile(isVideoFile.path)
                    const newFileObj = {
                        typeOfFile: "video",
                        fileName: isVideoFile.filename,
                        fileId: public_id,
                        fileUrl: secure_url,
                        question: req.body.questions[index]
                    }
    
                    const newValidParticipantFile = validateNewParticipantQuantitativeFile(newFileObj);
                    if (newValidParticipantFile.error) return;
    
                    await deleteFile(isVideoFile.filename);
                    const newFile = new ParticipantQuantitativeFile(newFileObj);
                    await newFile.save();
    
                    return newFile._id.toString();
                }
            } catch (error) {
                console.log("INFO: Not a file")
                return answer
            }
        }))
        
        newParticipantActivityObj.answers = passedAnswers;
        newParticipantActivityObj.refToQuestion = existingQuestionnaire._id;
        newParticipantActivityObj.externalParticipant = true;

        const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);
        await newParticipantActivity.save();

        const project = await Project.findById(existingQuestionnaire.project)
        if (project) {
            const notification = await new Notification({
                content: `${req.body.email} submitted a questionnaire in ${project.title}`,
                owner:  project.owner,
                projectId: project._id,
                type: "survey-submit"
            }).save()
            console.log(notification);
        }
        
        return res.status(200).send("Successfully submitted questionnaire!")
    }
    if (req.params.quanType === "trivia") {
        if (!req.body.answers) return res.status(400).send("'answers' required");
    
        if (!Array.isArray(req.body.answers)) return res.status(400).send("'answers' must be an array.");

        const existingTrivia = await Trivia.findOne({_id: mongoose.Types.ObjectId(req.params.itemId), ownerType: "client"});
        if (!existingTrivia) return res.status(404).send("Trivia not found");

        const totalParticipantsThatHaveTakenTheTrivia = await (await ParticipantQuantitativeActivity.find({ refToQuestion: req.params.itemId })).length;
        if ((existingTrivia.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenTheTrivia === existingTrivia.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this trivia has closed.")
    
        const participantAlreadyTookTrivia = await ParticipantQuantitativeActivity.findOne({ email: req.body.email, refToQuestion: req.params.itemId });
        if (participantAlreadyTookTrivia) return res.status(409).send("Sorry, you have already taken this trivia");
        
        const countOfCorrectAnswers = req.body.answers.map((answer, index) => existingTrivia.answers[index] === answer).filter(answer => answer).length;
        
        const newParticipantActivityObj = {
            typeOfQuantitativeResearch: quantitativeResearchTypes.trivia,
            score: countOfCorrectAnswers,
            email: req.body.email,
        }
        
        const validParticipantActivity = validateExternalParticipantQuantitativeActivity({ activity: newParticipantActivityObj, validateTriviaActivity: true});
        if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

        newParticipantActivityObj.refToQuestion = existingTrivia._id;
        newParticipantActivityObj.externalParticipant = true;

        const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);
        await newParticipantActivity.save();

        const project = await Project.findById(existingTrivia.project)
        if (project) {
            const notification = await new Notification({
                content: `${req.body.email} submitted a trivia in ${project.title}`,
                owner:  project.owner,
                projectId: project._id,
                type: "survey-submit"
            }).save()
            console.log(notification);
        }

        return res.status(200).send("Successfully submitted trivia!")
    }
    if (req.params.quanType === "poll") {
        if (!req.body.pollId) return res.status(400).send("'pollId' required.");
        if (!isMongooseIdValid(req.body.pollId)) return res.status(400).send("'pollId' must be a valid poll id");
        
        const existingPoll = await Poll.findOne({ _id: mongoose.Types.ObjectId(req.body.pollId), ownerType: "client" });
        if (!existingPoll) return res.status(404).send("Poll not found");

        const totalParticipantsThatHaveTakenThePoll = await (await ParticipantQuantitativeActivity.find({ refToPoll: req.params.itemId })).length;
        if ((existingPoll.numberOfParticipantsRequired) && (totalParticipantsThatHaveTakenThePoll === existingPoll.numberOfParticipantsRequired)) return res.status(400).send("Sorry, this poll has closed.")
    
        const participantAlreadyTookPoll = await ParticipantQuantitativeActivity.findOne({ email: req.body.email, refToPoll: req.body.pollId });
        if (participantAlreadyTookPoll) return res.status(409).send("Sorry, you have already taken this poll");
        
        const validPollOption = await PollChoice.findOne({ poll_id: existingPoll._id, "_id": req.body.pollOptionId });
        if (!validPollOption) return res.status(404).send("Poll option not found");
        
        const newParticipantActivityObj = {
            typeOfQuantitativeResearch: quantitativeResearchTypes.poll,
            email: req.body.email,
        }
        
        const validParticipantActivity = validateExternalParticipantQuantitativeActivity({ activity: newParticipantActivityObj, validatePollActivity: true});
        if (validParticipantActivity.error) return res.status(400).send(validParticipantActivity.error.details[0].message);

        newParticipantActivityObj.refToPoll = existingPoll._id;
        newParticipantActivityObj.externalParticipant = true;

        validPollOption.pollChoice.countFor += 1;
        await validPollOption.save();

        const project = await Project.findById(existingPoll.project)
        if (project) {
            const notification = await new Notification({
                content: `${req.body.email} submitted a poll in ${project.title}`,
                owner:  project.owner,
                projectId: project._id,
                type: "survey-submit"
            }).save()
            console.log(notification);
        }

        const newParticipantActivity = new ParticipantQuantitativeActivity(newParticipantActivityObj);
        await newParticipantActivity.save()

        return res.status(200).send("Successfully submitted poll!")
    }
})

router.get("/notifications", participantAuth, async(req, res) => {
        const notifications = await Notification.find({owner: req.user._id, read: false}).sort({ createdAt: 'desc' })
        console.log(notifications);
        return res.status(200).send(notifications)
})

router.get("/notifications/:id", participantAuth, async(req, res) => {
    const notification = await Notification.findById(req.params.id)
    if (!notification) {
        return res.status(404).send("Notification not found")
    }
    notification.read = true
    await notification.save()
    return res.status(200).send(notification)
})

router.post("/redeem-points",participantAuth,async(req,res)=>{
    const {phone,amount} = req.body;

    // #1 point  = 5 naira
    const user = await User.findById(req.user.user).select("-password")
    if(!user) return res.status(404).send('User not found')

    const super_admin = await Admin.findOne({email:'admin@penciledge.net'});
const point_rate = super_admin.pointRate ? super_admin.pointRate : 5;

const amount_to_points  = Number(amount) / point_rate;
if(amount_to_points > user.points) return res.status(400).send("Insufficient points!")

    const data = await getAirtime(Number(amount),phone)
    if(!data.data) {
      console.log(data)
      return res.status(500).send('Something went wrong!')}
 else{
  console.log(data)
  user.points -= amount_to_points;
  await user.save()
  await new redeemHistory({
    user:req.user._id,
    amount,
    date:Date.now(),
    phone:data.data.phone_number,
    network:data.data.network
  }).save()

  const participant = _.pick(req.user,["industry"])
         return res.status(200).send({participantId:req.user._id,
            user: _.pick(user,["_id","name","email","accountType","accountConfigured","accountVerified","points"]),
            ...participant,image:participant.image_url})
        }
})

router.get("/redeem-history",participantAuth,async(req,res)=>{
    const redeemHistories = await redeemHistory.find({user:req.user._id}).sort({_id:-1})
    if(redeemHistories) return res.status(200).send(redeemHistories)
    else return res.status(200).send([])
})

router.get("/earnings-history", participantAuth, async(req, res) => {
    const participantEarnings = await ParticipantEarningHistory.find({ participant: req.user._id });

    const earningsInCurrentYear = participantEarnings.filter(earning => new Date(earning.createdAt).getFullYear() === new Date().getFullYear())
    
    if (earningsInCurrentYear.length < 1) return res.status(200).send({
        message: "No data yet"
    })

    const [ labelsForData, outputData ] = [ ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], [] ];

    labelsForData.forEach((month, index) => {
        const dateOfEarningMatchingCurrentMonth = earningsInCurrentYear.filter(earning => new Date(earning.createdAt).getMonth() === index);

        if (dateOfEarningMatchingCurrentMonth.length < 1) return outputData.push(0);

        const totalEarningsForCurrentMonth = dateOfEarningMatchingCurrentMonth.reduce((a, b) => a + b.rewardEarned, 0);
        outputData.push(totalEarningsForCurrentMonth);
    })

    return res.status(200).send({
        label: "Earnings",
        data: outputData,
        labels: labelsForData,
    })
})

module.exports = router;