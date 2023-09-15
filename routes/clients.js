const express = require("express");
const router = express.Router();
const { clientAuth, userAuth } = require("../middlewares/auth");
const { validateNewClient, User: Client } = require("../models/client");
const User = require("../models/user");
const { generateAuthToken, isMongooseIdValid, uploadFile, deleteUploadedFile,
    deleteFile,
    validateRequestBody,
    generateHashedPassword } = require("../utils/user")
const _ = require("lodash")
const { Project, validateProject } = require("../models/project");
const { Poll, validatePoll } = require("../models/poll");
const { Survey, validateSurvey } = require("../models/survey");
// const { Question, validateQuestion } = require("../models/question");
const { Trivia, validateTrivia } = require("../models/trivia");
const { default: mongoose } = require("mongoose");
const { validateTriviaQuestions, TriviaQuestion } = require("../models/triviaQuestions");
const { validatePollChoice, PollChoice } = require("../models/pollQuestions");
const Room = require("../models/room")
const RoomParticipant = require("../models/roomParticipants");
const upload = require("../middlewares/upload")
const DirectMessage = require('../models/directMessage');
const emailService = require("../services/emailService")
const { Questionnaire, validateQuestionnaire } = require("../models/questionnaire");
const { validateQuestionnaireQuestion, QuestionnaireQuestion } = require("../models/questionnaireQuestions");
const { validateSurveyQuestion, SurveyQuestion } = require("../models/surveyQuestions");
const { LicenseManagerUserSubscriptions } = require("aws-sdk");
const { User: Participants } = require("../models/participant");
const validateObjectId = require("../middlewares/validateObjectId");
const GroupMessages = require("../models/groupMessage");
const fs = require('fs');
const { ParticipantProjects } = require("../models/participantProjects");
const { ParticipantQuantitativeActivity } = require("../models/participantQuantitativeActivity");
const { quantitativeResearchTypes } = require("../utils/quantitativeData");
const Notification = require("../models/notification");
const { validateReport, Report } = require("../models/report");
const { ReportData } = require("../models/reportsData");
const { ReportSubData } = require("../models/reportsSubData");
const moment = require('moment');
const smsService = require("../services/smsService");
const PaymentHistory = require("../models/paymentHistory");
const { ParticipantQuantitativeFile } = require("../models/participantQuantitativeFile");

const plans = ["basic", "premium", "enterprise"]

router.post("/signup", userAuth, async (req, res) => {
    const { error } = validateNewClient(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const { companyName, companyType, country, state, userRole } = req.body;
    const user = await User.findById(req.user._id);
    user.accountConfigured = true;
    user.accountType = "client";
    await user.save()

    await new Client({
        companyName,
        companyType,
        country,
        state,
        userRole,
        user: req.user._id
    }).save()

    //returns user's JWT
    const token = generateAuthToken(user._id, user.accountType, process.env.CLIENT_KEY, user.accountConfigured);

    return res
        .header("auth-token", token)
        .header("access-control-expose-headers", "auth-token")
        .status(201)
        .send("Account setup successfully!")
});

router.post("/subscribe", clientAuth, async (req, res) => {
    console.log(req.body)
    const { amount, paymentPlan } = req.body;

    const user = await User.findById(req.user.user._id)

    const today = Date.now()
    const format = 'YYYY-MM-DD hh:mm'
    user.isPaid = true;
    user.paidAt = moment(today).format(format)
    user.paymentPlan = paymentPlan;
    user.paymentAmount = amount;
    await user.save();

    await new PaymentHistory({
        client:req.user._id,
        plan:paymentPlan,
        date:Date.now(),
        amount
    }).save()

    return res.status(200).send({ isPaid: user.isPaid, paymentPlan: user.paymentPlan })
})

router.get("/subscribe-status", clientAuth, async (req, res) => {
    const user = await User.findById(req.user.user._id)
    if (user.isPaid) return res.send({ isPaid: user.isPaid, paymentPlan: user.paymentPlan })
    return res.send({ isPaid: false, paymentPlan: "paymentPlan" })
})

router.get("/profile", clientAuth, async (req, res) => {
    if (req.user) {
        const user = _.pick(req.user.user, ["_id", "name", "email", "accountType", "accountConfigured", "accountVerified", "isPaid", "paymentPlan"])
        console.log(req.user)
        return res.status(200).send({
            clientId: req.user._id, user,
            companyName: req.user.companyName, companyType: req.user.companyType,
            country: req.user.country, state: req.user.state, userRole: req.user.userRole, image: req.user.image_url
        })
    }
})

// @params userId valid sub-user account id
//returns sub-user profile details
router.get("/profile/:userId", clientAuth, async (req, res) => {
    const user = await User.findById(req.params.userId).select("-password");
    if (!user) return res.status(404).send('User not found!')
    const { companyName, companyType, userRole, accountConfigured, accountType, accountVerified} = req.user;
    const {name,email,image_url} = user;
    return res.status(200).send({
        clientId: user.client,
        user: { email, name, accountConfigured, accountType, accountVerified },
        companyName, companyType, userRole,
        image: image_url
    })
})

router.post("/create-sub-account", clientAuth, async (req, res) => {
    if (req.decoded.user) return res.status(401).send('Not authorized!')
    const { error } = validateRequestBody(req.body, null, null, null);
    if (error) return res.status(400).send(error.details[0].message);

    //restriction on sub user creation
    async function restrictUser_SubUser(isPaid, paymentPlan) {
     
        const users = await User.find({ client: req.user._id, accountType: "client" })

        if (users.length === 0) return false;

        if (!isPaid || !plans.includes(paymentPlan) ||
            isPaid && paymentPlan === plans[0] && users.length === 1 ||
            isPaid && paymentPlan === plans[1] && users.length === 3 ||
            isPaid && paymentPlan === plans[2] && users.length === 6) {
            return true;
        }

        if (isPaid && paymentPlan === plans[0] && users.length === 0 ||
            isPaid && paymentPlan === plans[1] && users.length < 3 ||
            isPaid && paymentPlan === plans[2] && users.length < 6) return false
    }

    const { isPaid, paymentPlan } = req.user.user;

    const restrict_user = await restrictUser_SubUser(isPaid, paymentPlan);

    if (restrict_user) return res.status(401).send('Upgrade your plan!')

    let user;

    const { name, email, password } = req.body;
    user = await User.findOne({ email });

    if (user) return res.status(400).send("Email already registered!")

    user = new User({
        client: req.user._id,
        name,
        email,
        password,
        subUser:true,
        accountConfigured: true,
        accountType: "client",
        accountVerified: true
    })
    user.password = await generateHashedPassword(password);
    await user.save()
    return res.status(200).send({ ..._.pick(user, ["name", "email"]), password })
})

router.get("/all-projects", clientAuth, async (req, res) => {
    if (!req.user) return res.status(401).send("Not authenticated!");
    const projects = await Project.find({ owner: req.user._id }).sort({ createdAt: 'desc' }).lean();
    console.log(req.user)
    if (!projects || projects.length === 0) return res.status(200).send([]);

    async function modifyUsersProjects() {
        let clonedProjects = [];

        await Promise.all(projects.map(async project => {
            const participantProjects = await ParticipantProjects.find({ project: project._id }).populate({
                path: "participant",
                select: "image_url",
                populate: [{
                    path: "user",
                    select: "name"
                }]
            })
            if (participantProjects?.length >= 1) {
                clonedProjects.push({ ...project, projectParticipants: participantProjects })
            } else {
                clonedProjects.push(project)
            }
        }))

        return clonedProjects;
    }

    const data = await modifyUsersProjects()

    // console.log("clonedProjects-->", data)
    return res.status(200).send(data.sort((a, b) => b.createdAt - a.createdAt));
})


router.get("/projects/:id", clientAuth, async(req, res) => {
    if (!isMongooseIdValid(req.params.id)) return res.status(400).send("Invalid project id provided");
    const foundProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(req.params.id) }).lean();
    if (!foundProject) return res.status(404).send("Project not found");
    
    let clonedProject = {};

    const participantProjects = await ParticipantProjects.find({ project: foundProject._id }).populate({
        path: "participant",
        select: "image_url",
        populate: [{
            path: "user",
            select: "name"
        }]
    }).lean()
    
    if (participantProjects?.length >= 1) {
        clonedProject = { ...foundProject, projectParticipants: participantProjects }
    } else {
        clonedProject = foundProject
    }

    return res.status(200).send(clonedProject);
})

router.post("/new-project", clientAuth, async (req, res) => {
    const types = ["qualitative", "quantitative"]
    const { title, researchType, goal } = req.body;
    const { error } = validateProject({ title, researchType, goal });
    if (error) return res.status(400).send(error.details[0].message);

    async function restrictUser_Qual(isPaid, paymentPlan) {
        const roomProjects = await Project.find({ researchType: types[0], owner: req.user._id });

        if (!isPaid || !plans.includes(paymentPlan) ||
            isPaid && paymentPlan === plans[0] && roomProjects.length === 5 ||
            isPaid && paymentPlan === plans[1] && roomProjects.length === 10 ||
            isPaid && paymentPlan === plans[2] && roomProjects.length === 15) return true;

        if (isPaid && paymentPlan === plans[0] && roomProjects.length < 5 ||
            isPaid && paymentPlan === plans[1] && roomProjects.length < 10 ||
            isPaid && paymentPlan === plans[2] && roomProjects.length < 15) return false
    }

    const { isPaid, paymentPlan } = req.user.user;
    const restrict_user = await restrictUser_Qual(isPaid, paymentPlan)

    if (restrict_user && researchType === types[0]) return res.status(400).send('Upgrade your plan!')

    const project = new Project({ ...req.body, owner: req.user._id });
    await project.save();
    return res.status(200).send(project);
})

router.put("/edit-project/:projectId", clientAuth, async (req, res) => {
    const { error } = validateProject({ ...req.body });
    if (error) return res.status(400).send(error.details[0].message);

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findById(req.params.projectId);
    if (!existingProject) return res.status(404).send("No project found");

    existingProject.title = req.body.title;
    existingProject.researchType = req.body.researchType;
    existingProject.goal = req.body.goal;
    if (req.body.startDate) existingProject.startDate = req.body.startDate;
    if (req.body.endDate) existingProject.endDate = req.body.endDate;

    await existingProject.save();

    return res.status(200).send(existingProject);
})

router.get("/projects/:projectId/all-surveys", clientAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(req.params.projectId) });
    if (!existingProject) return res.status(404).send("No project found");

    const surveys = await Survey.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-questions",
                localField: "_id",
                foreignField: "surveyId",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    return res.status(200).send(surveys);
});

router.get("/projects/:projectId/all-questionnaires", clientAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(req.params.projectId) });
    if (!existingProject) return res.status(404).send("No project found");

    const questionnaires = await Questionnaire.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-questionnaire-questions",
                localField: "_id",
                foreignField: "questionnaireId",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    return res.status(200).send(questionnaires);
});

router.get("/projects/:projectId/all-polls", clientAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(req.params.projectId) });
    if (!existingProject) return res.status(404).send("No project found");

    const polls = await Poll.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-poll-choices",
                localField: "_id",
                foreignField: "poll_id",
                as: "polls",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    return res.status(200).send(polls);
});

router.get("/projects/:projectId/all-trivias", clientAuth, async (req, res) => {
    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(req.params.projectId) });
    if (!existingProject) return res.status(404).send("No project found");

    const trivias = await Trivia.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-trivia-questions",
                localField: "_id",
                foreignField: "trivia_id",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    return res.status(200).send(trivias);
});

router.post("/project-survey/:projectId", clientAuth, async (req, res) => {
    const { title, ownerType, duration, numberOfParticipantsRequired } = req.body;
async function restrictUser(isPaid,paymentPlan){
const surveys = await Survey.find({}).populate("project")
const user_surveys = surveys.find(survey=>survey?.project?.owner===req.user._id)
if(!user_surveys || user_surveys.length===0) return false;

if(!isPaid || !plans.includes(paymentPlan) ||
isPaid && paymentPlan === plans[0] && user_surveys.length=== 5 ||
isPaid && paymentPlan === plans[1] && user_surveys.length=== 10 || 
isPaid && paymentPlan === plans[2] && user_surveys.length=== 50
) return true

if(isPaid || plans.includes(paymentPlan) || 
isPaid && paymentPlan === plans[0] && user_surveys.length < 5 ||
isPaid && paymentPlan === plans[1] && user_surveys.length < 10 || 
isPaid && paymentPlan === plans[2] && user_surveys.length < 50
) return false
}

const {isPaid,paymentPlan}=req.user.user;
const restrict_user = await restrictUser(isPaid,paymentPlan)

if(restrict_user) return res.status(400).send("Upgrade your plan!")

    if (!req.body.questions) return res.status(400).send("'questions' required.");

    if (req.body.questions.length === 0) return res.status(400).send("No questions included.")

    /**UNCOMMENT THESE LINES BELOW WHEN TESTING WITH POSTMAN */
    // try {
    //     req.body.questions = req.body.questions.map(question => JSON.parse(question));
    // } catch (error) {
    //     return res.status(400).send("All items in 'questions' must be of type 'object'");
    // }

    const { error } = validateSurvey({ title, ownerType, duration, numberOfParticipantsRequired });
    if (error) return res.status(400).send(error.details[0].message);

    const allValidQuestions = req.body.questions.every(question => {
        const validQuestion = validateSurveyQuestion({ type: question.type, text: question.text });
        if (validQuestion.error) return false;

        if (question.hasChildQuestion) {
            if (!question.childQuestions) return false;
            question.childQuestions.forEach(childQuestion => {
                const validChildQuestion = validateSurveyQuestion({ type: childQuestion.type, text: childQuestion.text });
                if (validChildQuestion.error) return false;
            })
        }

        return true;
    })

    if (!allValidQuestions) return res.status(400).send("Each question must have a 'text' at least 3 characters long and a 'type' which must be one of ['singleChoice', 'multipleChoice', 'singleOpen', 'multipleOpen', 'rating']")

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).send("Project not found!")

    const areSingleChoiceQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'singleChoice') {
            if (!question.options) return false

            if (!Array.isArray(question.options)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.options) return false
                if (!Array.isArray(childQuestion.options)) return false
            })
        }
        return true
    })
    if (!areSingleChoiceQuestionsValid) return res.status(400).send("Each 'singleChoice' question must have an array of 'options'.");

    const allSingleChoiceQuestionsHaveOptions = req.body.questions.every(question => {
        if (question.type === 'singleChoice') {
            if (question.options.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.options.length < 1) return false
            })
        }
        return true
    })
    if (!allSingleChoiceQuestionsHaveOptions) return res.status(400).send("Each 'singleChoice' question should have at least one option.");

    const areMultiChoiceQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'multipleChoice') {
            if (!question.options) return false

            if (!Array.isArray(question.options)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multipleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.options) return false
                if (!Array.isArray(childQuestion.options)) return false
            })
        }
        return true
    })
    if (!areMultiChoiceQuestionsValid) return res.status(400).send("Each 'multipleChoice' question must have an array of 'options'.");

    const allMultiChoiceQuestionsHaveOptions = req.body.questions.every(question => {
        if (question.type === 'multipleChoice') {
            if (question.options.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multipleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.options.length < 1) return false
            })
        }
        return true
    })
    if (!allMultiChoiceQuestionsHaveOptions) return res.status(400).send("Each 'multipleChoice' question should have at least one option.");

    const areSingleGridQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'singleGrid') {
            if (!question.rows) return false
            if (!question.columns) return false

            if (!Array.isArray(question.rows)) return false
            if (!Array.isArray(question.columns)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.rows) return false
                if (!childQuestion.columns) return false
                if (!Array.isArray(childQuestion.rows)) return false
                if (!Array.isArray(childQuestion.columns)) return false
            })
        }
        return true
    })
    if (!areSingleGridQuestionsValid) return res.status(400).send("Each 'singleGrid' question must have an array of 'rows' and 'columns'.");

    const allSingleGridQuestionsHaveAtLeastOneRowAndColumn = req.body.questions.every(question => {
        if (question.type === 'singleGrid') {
            if (question.rows.length < 1) return false
            if (question.columns.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.rows.length < 1) return false
                if (childQuestion.columns.length < 1) return false
            })
        }
        return true
    })
    if (!allSingleGridQuestionsHaveAtLeastOneRowAndColumn) return res.status(400).send("Each 'singleGrid' question should have at least one row and column.");

    const areMultiGridQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'multiGrid') {
            if (!question.rows) return false
            if (!question.columns) return false

            if (!Array.isArray(question.rows)) return false
            if (!Array.isArray(question.columns)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multiGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.rows) return false
                if (!childQuestion.columns) return false
                if (!Array.isArray(childQuestion.rows)) return false
                if (!Array.isArray(childQuestion.columns)) return false
            })
        }
        return true
    })
    if (!areMultiGridQuestionsValid) return res.status(400).send("Each 'multiGrid' question must have an array of 'rows' and 'columns'.");

    const allMultiGridQuestionsHaveAtLeastOneRowAndColumn = req.body.questions.every(question => {
        if (question.type === 'multiGrid') {
            if (question.rows.length < 1) return false
            if (question.columns.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multiGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.rows.length < 1) return false
                if (childQuestion.columns.length < 1) return false
            })
        }
        return true
    })
    if (!allMultiGridQuestionsHaveAtLeastOneRowAndColumn) return res.status(400).send("Each 'multiGrid' question should have at least one row and column.");

    const survey = new Survey({ title: title, project: req.params.projectId, ownerType: ownerType, duration: duration, numberOfParticipantsRequired: numberOfParticipantsRequired });
    req.body.questions.forEach(async (question) => {
        const newQuestion = new SurveyQuestion({
            surveyId: survey._id,
            text: question.text,
            type: question.type,
            options: null,
        });

        if (question.type === 'singleChoice' || question.type === 'multipleChoice') {
            newQuestion.options = question.options.map(option => {
                if (typeof option === "object") return option.optionText;
                return option
            });
            question.options.forEach(option => {
                if (option.isCloseOption) {
                    const optionIndex = newQuestion.options.findIndex(opt => opt === option.optionText);
                    if (optionIndex === -1) return
                    newQuestion.options[optionIndex] = {
                        optionText: option.optionText,
                        isCloseOption: true,
                    }
                }
            })
            if (question.applyRandomisation) newQuestion.applyRandomisation = true;
        }
        if (question.type === 'singleGrid' || question.type === 'multiGrid') {
            newQuestion.rows = question.rows;
            newQuestion.columns = question.columns;
        }
        if (question.type === 'upload') newQuestion.uploadType = question.uploadType ? question.uploadType : null;

        if (question.hasChildQuestion) {
            const childQuestionIds = [];
            const whenToShowChildren = [];

            question.childQuestions.forEach(async (childQuestion) => {
                const newChildQuestion = new SurveyQuestion({
                    surveyId: survey._id,
                    text: childQuestion.text,
                    type: childQuestion.type,
                    options: null,
                    isChildQuestion: true,
                });
    
                if (childQuestion.type === 'singleChoice' || childQuestion.type === 'multipleChoice') {
                    newChildQuestion.options = childQuestion.options.map(option => {
                        if (typeof option === "object") return option.optionText;
                        return option
                    });

                    if (childQuestion.type === 'singleChoice') {
                        newChildQuestion.showParentOptions = childQuestion.showParentOptions;
                        childQuestion.options.forEach(option => { 
                            if (option.isCloseOption) {
                                const optionIndex = newChildQuestion.options.findIndex(opt => opt === option.optionText);
                                if (optionIndex === -1) return
                                newChildQuestion.options[optionIndex] = {
                                    optionText: option.optionText,
                                    isCloseOption: true,
                                }
                            }
                        });
                    }
                    if (childQuestion.applyRandomisation) newChildQuestion.applyRandomisation = true;
                }
                if (childQuestion.type === 'singleGrid' || childQuestion.type === 'multiGrid') {
                    newChildQuestion.rows = childQuestion.rows;
                    newChildQuestion.columns = childQuestion.columns;
                }
                
                if (childQuestion.hasTextPiping) newChildQuestion.hasTextPiping = true;
                
                childQuestionIds.push(newChildQuestion._id);
                whenToShowChildren.push(childQuestion.whenToShow);
                
                await newChildQuestion.save();
            })
            newQuestion.hasChildQuestion = true;
            newQuestion.childQuestionIds = childQuestionIds;
            newQuestion.showChildIfAnswered = whenToShowChildren.every(item => item);
        }
        await newQuestion.save();
    });
    await survey.save()
    const participants = await ParticipantProjects.find({ project: req.params.projectId })
    const projectOwner = await Client.findById(project.owner).populate("user")
    participants.map(async (participant) => {
        const notification = await new Notification({
            content: `${projectOwner.companyName} has added a new survey to ${project.title}`,
            owner: participant.participant,
            projectId: project._id,
            type: "research-update"
        }).save()
        console.log(notification);
    })
    return res.status(200).send(survey)
})

router.post("/project-poll/:projectId", clientAuth, async (req, res) => {
    const { title, ownerType, rewards, numberOfParticipantsRequired } = req.body;

    async function restrictUser(isPaid,paymentPlan){
        const polls = await Poll.find({}).populate("project")
        const user_polls = polls.find(poll=>poll.project.owner===req.user._id)
        if(!user_polls || user_polls.length===0) return false;
        
        if(!isPaid || !plans.includes(paymentPlan) ||
        isPaid && paymentPlan === plans[0] && user_polls.length=== 5 ||
        isPaid && paymentPlan === plans[1] && user_polls.length=== 30 || 
        isPaid && paymentPlan === plans[2] && user_polls.length=== 50
        ) return true
        
        if(isPaid || plans.includes(paymentPlan) || 
        isPaid && paymentPlan === plans[0] && user_polls.length < 5 ||
        isPaid && paymentPlan === plans[1] && user_polls.length < 30 || 
        isPaid && paymentPlan === plans[2] && user_polls.length < 50
        ) return false
        }

        const {isPaid,paymentPlan} = req.user.user;
        const restrict_user = await restrictUser(isPaid,paymentPlan)

        if(restrict_user) return res.status(400).send('Upgrade your plan!')

    if (!req.body.pollChoices) return res.status(400).send("'pollChoices' required.");

    if (req.body.pollChoices.length === 0) return res.status(400).send("No polls included.")

    /**UNCOMMENT THESE LINES BELOW WHEN TESTING WITH POSTMAN */
    // try {
    //     req.body.pollChoices = req.body.pollChoices.map(pollChoice => JSON.parse(pollChoice));
    // } catch (error) {
    //     return res.status(400).send("All items in 'pollChoices' must be of type 'object'");
    // }

    const { error } = validatePoll({ title, ownerType, rewards, numberOfParticipantsRequired });
    if (error) return res.status(400).send(error.details[0].message);

    const validPollChoices = validatePollChoice({ pollChoices: req.body.pollChoices })
    if (validPollChoices.error) return res.status(400).send(validPollChoices.error.details[0].message);

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).send("Project not found!")

    const poll = new Poll({ title: title, project: req.params.projectId, ownerType: ownerType, rewards: rewards, numberOfParticipantsRequired: numberOfParticipantsRequired});

    req.body.pollChoices.forEach(async (choice) => {
        const pollChoice = new PollChoice({
            pollChoice: choice,
            poll_id: poll._id,
        });

        await pollChoice.save();
    })

    await poll.save();
    const participants = await ParticipantProjects.find({ project: req.params.projectId })
    const projectOwner = await Client.findById(req.user._id).populate("user")
    participants.map(async (participant) => {
        const notification = await new Notification({
            content: `${projectOwner.companyName} has added a new poll to ${project.title}`,
            owner: participant.participant,
            projectId: project._id,
            type: "research-update"
        }).save()
        console.log(notification);
    })
    return res.status(200).send(poll);
})

router.post("/project-questionnaire/:projectId", clientAuth, async (req, res) => {
    const { title, ownerType, duration, numberOfParticipantsRequired } = req.body;

    async function restrictUser(isPaid,paymentPlan){
        const questions = await Questionnaire.find({}).populate("project")
        const user_questions = questions.find(question=>question.project.owner===req.user._id)
        if(!user_questions || user_questions.length===0) return false;
        
        if(!isPaid || !plans.includes(paymentPlan) ||
        isPaid && paymentPlan === plans[0] && user_questions.length=== 5 ||
        isPaid && paymentPlan === plans[1] && user_questions.length=== 10 || 
        isPaid && paymentPlan === plans[2] && user_surveys.length=== 30
        ) return true
        
        if(isPaid || plans.includes(paymentPlan) || 
        isPaid && paymentPlan === plans[0] && user_questions.length < 5 ||
        isPaid && paymentPlan === plans[1] && user_questions.length < 10 || 
        isPaid && paymentPlan === plans[2] && user_questions.length < 30
        ) return false
        }

        const {isPaid,paymentPlan} = req.user.user
const restrict_user = await restrictUser(isPaid,paymentPlan)
if(restrict_user) return res.status(400).send('Upgrad your plan!')


    if (!req.body.questions) return res.status(400).send("'questions' required.");

    if (req.body.questions.length === 0) return res.status(400).send("No questions included.")

    /**UNCOMMENT THESE LINES BELOW WHEN TESTING WITH POSTMAN */
    // try {
    //     req.body.questions = req.body.questions.map(question => JSON.parse(question));
    // } catch (error) {
    //     return res.status(400).send("All items in 'questions' must be of type 'object'");
    // }

    const { error } = validateQuestionnaire({ title, ownerType, duration, numberOfParticipantsRequired });
    if (error) return res.status(400).send(error.details[0].message);

    const allValidQuestions = req.body.questions.every(question => {
        const validQuestion = validateQuestionnaireQuestion({ type: question.type, text: question.text });
        if (validQuestion.error) return false;

        if (question.hasChildQuestion) {
            if (!question.childQuestions) return false;
            question.childQuestions.forEach(childQuestion => {
                const validChildQuestion = validateQuestionnaireQuestion({ type: childQuestion.type, text: childQuestion.text });
                if (validChildQuestion.error) return false;
            })
        }

        return true;
    })

    if (!allValidQuestions) return res.status(400).send("Each question must have a 'text' at least 3 characters long and a 'type' which must be one of ['singleChoice', 'multipleChoice', 'singleOpen', 'multipleOpen', 'rating']")

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).send("Project not found!")

    const areSingleChoiceQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'singleChoice') {
            if (!question.options) return false

            if (!Array.isArray(question.options)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.options) return false
                if (!Array.isArray(childQuestion.options)) return false
            })
        }
        return true
    })
    if (!areSingleChoiceQuestionsValid) return res.status(400).send("Each 'singleChoice' question must have an array of 'options'.");

    const allSingleChoiceQuestionsHaveOptions = req.body.questions.every(question => {
        if (question.type === 'singleChoice') {
            if (question.options.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.options.length < 1) return false
            })
        }
        return true
    })
    if (!allSingleChoiceQuestionsHaveOptions) return res.status(400).send("Each 'singleChoice' question should have at least one option.");

    const areMultiChoiceQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'multipleChoice') {
            if (!question.options) return false

            if (!Array.isArray(question.options)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multipleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.options) return false
                if (!Array.isArray(childQuestion.options)) return false
            })
        }
        return true
    })
    if (!areMultiChoiceQuestionsValid) return res.status(400).send("Each 'multipleChoice' question must have an array of 'options'.");

    const allMultiChoiceQuestionsHaveOptions = req.body.questions.every(question => {
        if (question.type === 'multipleChoice') {
            if (question.options.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multipleChoice'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.options.length < 1) return false
            })
        }
        return true
    })
    if (!allMultiChoiceQuestionsHaveOptions) return res.status(400).send("Each 'multipleChoice' question should have at least one option.");

    const areSingleGridQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'singleGrid') {
            if (!question.rows) return false
            if (!question.columns) return false

            if (!Array.isArray(question.rows)) return false
            if (!Array.isArray(question.columns)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.rows) return false
                if (!childQuestion.columns) return false
                if (!Array.isArray(childQuestion.rows)) return false
                if (!Array.isArray(childQuestion.columns)) return false
            })
        }
        return true
    })
    if (!areSingleGridQuestionsValid) return res.status(400).send("Each 'singleGrid' question must have an array of 'rows' and 'columns'.");

    const allSingleGridQuestionsHaveAtLeastOneRowAndColumn = req.body.questions.every(question => {
        if (question.type === 'singleGrid') {
            if (question.rows.length < 1) return false
            if (question.columns.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'singleGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.rows.length < 1) return false
                if (childQuestion.columns.length < 1) return false
            })
        }
        return true
    })
    if (!allSingleGridQuestionsHaveAtLeastOneRowAndColumn) return res.status(400).send("Each 'singleGrid' question should have at least one row and column.");

    const areMultiGridQuestionsValid = req.body.questions.every(question => {
        if (question.type === 'multiGrid') {
            if (!question.rows) return false
            if (!question.columns) return false

            if (!Array.isArray(question.rows)) return false
            if (!Array.isArray(question.columns)) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multiGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (!childQuestion.rows) return false
                if (!childQuestion.columns) return false
                if (!Array.isArray(childQuestion.rows)) return false
                if (!Array.isArray(childQuestion.columns)) return false
            })
        }
        return true
    })
    if (!areMultiGridQuestionsValid) return res.status(400).send("Each 'multiGrid' question must have an array of 'rows' and 'columns'.");

    const allMultiGridQuestionsHaveAtLeastOneRowAndColumn = req.body.questions.every(question => {
        if (question.type === 'multiGrid') {
            if (question.rows.length < 1) return false
            if (question.columns.length < 1) return false
        }
        if ((question.hasChildQuestion) && (question.childQuestions.every(childQuestion => childQuestion.type === 'multiGrid'))) {
            question.childQuestions.forEach(childQuestion => {
                if (childQuestion.rows.length < 1) return false
                if (childQuestion.columns.length < 1) return false
            })
        }
        return true
    })
    if (!allMultiGridQuestionsHaveAtLeastOneRowAndColumn) return res.status(400).send("Each 'multiGrid' question should have at least one row and column.");

    const questionnaire = new Questionnaire({ title: title, project: req.params.projectId, ownerType: ownerType, duration: duration, numberOfParticipantsRequired: numberOfParticipantsRequired });
    req.body.questions.forEach(async (question) => {
        const newQuestion = new QuestionnaireQuestion({
            questionnaireId: questionnaire._id,
            text: question.text,
            type: question.type,
            options: null,
        });
        if (question.type === 'singleChoice' || question.type === 'multipleChoice') {
            newQuestion.options = question.options.map(option => {
                if (typeof option === "object") return option.optionText;
                return option
            });
            question.options.forEach(option => {
                if (option.isCloseOption) {
                    const optionIndex = newQuestion.options.findIndex(opt => opt === option.optionText);
                    if (optionIndex === -1) return
                    newQuestion.options[optionIndex] = {
                        optionText: option.optionText,
                        isCloseOption: true,
                    }
                }
            })
            if (question.applyRandomisation) newQuestion.applyRandomisation = true;
        }
        if (question.type === 'singleGrid' || question.type === 'multiGrid') {
            newQuestion.rows = question.rows;
            newQuestion.columns = question.columns;
        }

        if (question.type === 'upload') newQuestion.uploadType = question.uploadType ? question.uploadType : null;

        if (question.hasChildQuestion) {
            const childQuestionIds = [];
            const whenToShowChildren = [];

            question.childQuestions.forEach(async (childQuestion) => {
                const newChildQuestion = new QuestionnaireQuestion({
                    questionnaireId: questionnaire._id,
                    text: childQuestion.text,
                    type: childQuestion.type,
                    options: null,
                    isChildQuestion: true,
                });

                if (childQuestion.type === 'singleChoice' || childQuestion.type === 'multipleChoice') {
                    newChildQuestion.options = childQuestion.options.map(option => {
                        if (typeof option === "object") return option.optionText;
                        return option
                    });

                    if (childQuestion.type === 'singleChoice') {
                        newChildQuestion.showParentOptions = childQuestion.showParentOptions;
                        childQuestion.options.forEach(option => { 
                            if (option.isCloseOption) {
                                const optionIndex = newChildQuestion.options.findIndex(opt => opt === option.optionText);
                                if (optionIndex === -1) return
                                newChildQuestion.options[optionIndex] = {
                                    optionText: option.optionText,
                                    isCloseOption: true,
                                }
                            }
                        });
                    }
                    if (childQuestion.applyRandomisation) newChildQuestion.applyRandomisation = true;
                }
                if (childQuestion.type === 'singleGrid' || childQuestion.type === 'multiGrid') {
                    newChildQuestion.rows = childQuestion.rows;
                    newChildQuestion.columns = childQuestion.columns;
                }

                if (childQuestion.hasTextPiping) newChildQuestion.hasTextPiping = true;

                childQuestionIds.push(newChildQuestion._id);
                whenToShowChildren.push(childQuestion.whenToShow);
                
                await newChildQuestion.save();
            });

            newQuestion.hasChildQuestion = true;
            newQuestion.childQuestionIds = childQuestionIds;
            newQuestion.showChildIfAnswered = whenToShowChildren.every(item => item);
        }
        await newQuestion.save();
    });

    await questionnaire.save()
    const participants = await ParticipantProjects.find({ project: req.params.projectId })
    const projectOwner = await Client.findById(req.user._id).populate("user")
    participants.map(async (participant) => {
        const notification = await new Notification({
            content: `${projectOwner.companyName} has added a new questionnaire to ${project.title}`,
            owner: participant.participant,
            projectId: project._id,
            type: "research-update"
        }).save()
        console.log(notification);
    })
    return res.status(200).send(questionnaire)
});


router.post("/project-trivia/:projectId", clientAuth, async (req, res) => {3
    const { title, answers, ownerType, rewards, numberOfParticipantsRequired } = req.body;

    async function restrictUser(isPaid,paymentPlan){
        const trivia = await Trivia.find({}).populate("project")
        const user_trivias = trivia.find(trv=>trv.project.owner===req.user._id)
        if(!user_trivias || user_trivias.length===0) return false;
        
        if(!isPaid || !plans.includes(paymentPlan) ||
        isPaid && paymentPlan === plans[0] && user_trivias.length=== 5 ||
        isPaid && paymentPlan === plans[1] && user_trivias.length=== 10 || 
        isPaid && paymentPlan === plans[2] && user_trivias.length=== 30
        ) return true
        
        if(isPaid || plans.includes(paymentPlan) || 
        isPaid && paymentPlan === plans[0] && user_trivias.length < 5 ||
        isPaid && paymentPlan === plans[1] && user_trivias.length < 10 || 
        isPaid && paymentPlan === plans[2] && user_trivias.length < 30
        ) return false
        }

        const {isPaid,paymentPlan} = req.user.user;
        const restrict_user = await restrictUser(isPaid,paymentPlan);
        if (restrict_user) return res.status(400).send('Upgrade your plan!')

    if (!req.body.questions) return res.status(400).send("'questions' required.");

    if (req.body.questions.length === 0) return res.status(400).send("No questions included.")

    /**UNCOMMENT THESE LINES BELOW WHEN TESTING WITH POSTMAN */
    // try {
    //     console.log(req.body.questions)
    //     req.body.questions = req.body.questions.map(question => JSON.parse(question));
    // } catch (error) {
    //     return res.status(400).send("All items in 'questions' must be of type 'object'");
    // }

    const { error } = validateTrivia({ title, answers, ownerType, rewards, numberOfParticipantsRequired });
    if (error) return res.status(400).send(error.details[0].message);

    const { questionsError } = validateTriviaQuestions({ questions: req.body.questions });
    if (questionsError) return res.status(400).send(questionsError.details[0].message);

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).send("Project not found!");

    // check to make sure that for every question, the answer passed is in the options
    const checkOfQuestionsWithAnswers = req.body.questions.map((question, index) => question.options && question.options.map(String).includes(answers[index]));
    console.log(checkOfQuestionsWithAnswers);

    if (!checkOfQuestionsWithAnswers.every(check => check)) return res.status(400).send("Please make sure that the 'options' for each question has the answer passed.")

    const trivia = new Trivia({
        title: title,
        answers: answers,
        project: req.params.projectId, 
        ownerType: ownerType,
        rewards: rewards,
        numberOfParticipantsRequired: numberOfParticipantsRequired
    });

    req.body.questions.forEach(async (question) => {
        const triviaQuestion = new TriviaQuestion({
            questions: question,
            trivia_id: trivia._id,
        });

        await triviaQuestion.save();
    })

    await trivia.save();
    const participants = await ParticipantProjects.find({ project: req.params.projectId })
    const projectOwner = await Client.findById(req.user._id).populate("user")
    participants.map(async (participant) => {
        const notification = await new Notification({
            content: `${projectOwner.companyName} has added a new trivia to ${project.title}`,
            owner: participant.participant,
            projectId: project._id,
            type: "research-update"
        }).save()
        console.log(notification);
    })
    return res.status(200).send(trivia)
})

router.put("/edit-profile", clientAuth, async (req, res) => {
    const { companyName, companyType, userRole, email, subUser } = req.body;
    const { error } = validateNewClient(null, { companyName, companyType, userRole, email })
    if (error) return res.status(400).send(error.details[0].message)
    let user;
    if (email) {
       user = await User.findById(!subUser ? req.user.user._id : req.decoded.user)
        if (user.email !== email) {
            const message = "Email registered to another user!"
            const emailRegistered = await User.findOne({ email })
            if (emailRegistered) {
                if (emailRegistered.accountType === "participant") return res.status(409).send(message)
                if (emailRegistered.accountType === "client") return res.status(409).send(message)
            } else {
                user.email = email;
                await user.save()
            }
        }
    }

    // if (subUser) {
    //     const checkUser = await User.findByIdAndUpdate(subUser, { companyName, companyType, userRole, email }, { new: true })
    //     return res.status(201).send({
    //         clientId: checkUser.user,
    //         user: _.pick(checkUser, ["name", "email", "_id", "accountConfigured", "accountType", "accountVerified"]),
    //         companyName, companyType, userRole
    //     })
    // }

    const data = ["name", "email", "_id", "accountConfigured", "accountType", "accountVerified"]
if(subUser){
    const {companyName, companyType, userRole} = req.user;
    const {image_url:image} = user;
    return res.status(201).send({
                clientId: req.user._id,
                user: _.pick(user, data),
                companyName, companyType, userRole,
                image
            })
}

    const client = await Client.findByIdAndUpdate(req.user._id, { companyName, companyType, userRole }, { new: true }).populate("user", ["-password"])
    const {companyName:companyName_new, companyType:companyType_new, userRole:userRole_new} = client.user;
    return res.status(201).send({
        clientId:client._id,
        user: _.pick(user, data),
        companyName:companyName_new, companyType:companyType_new, userRole:userRole_new,
        image:client.image_url
    });
})


router.put("/edit-image", [clientAuth, upload.single('image')], async (req, res) => {
    const client = await Client.findById(req.user._id);
    if (!req.file) return res.status(400).send('Please upload a file!')
    console.log(req.file);


    if (req?.decoded?.user) {
        const user = req?.decoded?.user;
        const subUser = await User.findById(user);
        const { secure_url, public_id } = await uploadFile(req.file.path)

        async function saveUser() {
            subUser.image = req.file.filename;
            subUser.image_id = public_id;
            subUser.image_url = secure_url;
            await subUser.save()
            await deleteFile(req.file.filename)
        }

        function returnUserDetails(user) {
            const { image_url:image } = user;
            const {companyName, companyType, userRole} = req.user;
            return res.status(201).send({
                clientId: user.user,
                user: _.pick(user, ["name", "email", "_id", "accountConfigured", "accountType", "accountVerified"]),
                companyName, companyType, userRole,image
            })
        }
        if (subUser.image) {
            await deleteUploadedFile(subUser.image_id)
            await saveUser()
            console.log(subUser)
            returnUserDetails(subUser)
            console.log("first block ran")
        } else {
            await saveUser()
            console.log(subUser)
            returnUserDetails(subUser)
            console.log("second block ran")
        }
    }else{
        if (client.image) {
            deleteUploadedFile(client.image_id)
            const { secure_url, public_id } = await uploadFile(req.file.path)
            console.log(secure_url + "\n" + public_id)
            client.image = req.file.filename
            client.image_id = public_id
            client.image_url = secure_url
            await client.save()
            await deleteFile(req.file.filename)
            const user = _.pick(req.user.user, ["_id", "name", "email", "accountType", "accountConfigured", "accountVerified"])
            return res.status(200).send({
                clientId: req.user._id, user,
                companyName: req.user.companyName, companyType: req.user.companyType,
                country: req.user.country, state: req.user.state, userRole: req.user.userRole, image: secure_url
            })
        } else {
            const { secure_url, public_id } = await uploadFile(req.file.path)
            console.log(secure_url + "\n" + public_id)
            client.image = req.file.filename
            client.image_id = public_id
            client.image_url = secure_url
            await client.save()
            await deleteFile(req.file.filename)
            console.log(client)
            const user = _.pick(req.user.user, ["_id", "name", "email", "accountType", "accountConfigured", "accountVerified"])
            return res.status(200).send({
                clientId: req.user._id, user,
                companyName: req.user.companyName, companyType: req.user.companyType,
                country: req.user.country, state: req.user.state, userRole: req.user.userRole, image: secure_url
            })
        }
    }


   


})

router.get("/check-room/:projectId", clientAuth, async (req, res) => {
    const project = await Project.findById(req.params.projectId);
    if (project) {
        console.log("project-->", project)
        const room = await Room.findOne({ project: req.params.projectId })
        if (room) {
            const participant = await RoomParticipant.findOne({ room: room._id })
            console.log(participant)
            const participantProjects = await ParticipantProjects.find({ project: req.params.projectId }).populate({
                path: "participant",
                select: "image_url",
                populate: [{
                    path: "user",
                    select: "name"
                }]
            })
            if (participant) return res.status(200).send({ participant, participants: participantProjects })
            else return;
        }
        else return;
    } else {
        return res.status(404).send('Project not found!');
    }
})


router.get("/get-participants/:email", clientAuth, async (req, res) => {

    const email = {
        $regex: req.params.email,
        $options: "i"
    }

    const users = await User.find({ accountConfigured: true, accountVerified: true, accountType: "participant", email })
    //const users =await User.find({email})
    if (!users) return res.status(404).send('User not found!')
    return res.status(200).send(users)
})

router.get("/participant-users", clientAuth, async (req, res) => {
    const participants = await Participants.find({}).populate("user")
    console.log(participants)
    return res.status(200).send(participants)
})

router.post("/invite-to-project", clientAuth, async (req, res) => {
    const { roomId, users, projectId, method, quantItemId, quanType } = req.body;
    function mailUsers(users = [],
        researchType,
        projectTitle, moderator, roomId,
        template = "addParticipantMeeting", subject = "Invitation to research project", participantsCount) {
        const fields = ["email", "name"];
        if (method === "upload") {
            users.find(user => {
                if (!user.name || !user.email) throw new Error("Invalid fields");
            })
        }
        if (researchType === "qualitative") {
            console.log(researchType)
            users.map(user => {
                emailService(user.email, {
                    participant_name: user.name ? user.name : "there",
                    roomId,
                    title: projectTitle,
                    moderator,
                    template,
                    subject
                })
            })
        } else {
            console.log(researchType)
            users.map(user => {
                emailService(user.email, {
                    participant_name: user.name ? user.name : "there",
                    title: projectTitle,
                    moderator,
                    template: "inviteParticipant",
                    subject,
                    count: participantsCount,
                    projectId: roomId,
                })
            })
        }


    }
    
    const room = await Room.findOne({ _id: roomId }).populate("owner", ['name']);
    console.log("room-->", room)

    if (room) {
        const project = await Project.findById(room.project)
        const projectOwner = await Client.findById(req.user._id).populate("user")
        console.log("project--->", project)
        mailUsers(users, project.researchType, project.title, room.owner.name, room._id)

        // users.map(async (user) => {
        //     notifyUser(user, project)
        // })

        users.map(async (user) => {
            const participant_user = await User.findOne({ email: user.email }).lean()
            const notification = await new Notification({
                content: `${projectOwner.companyName} invited to join ${project.title} research project`,
                owner: participant_user,
                projectId: project._id,
                type: "research-invite"
            }).save()
            console.log(notification);
        })

        return res.status(200).send(`Sent invite mail to ${users.length > 1 ? 'users' : "user"}!`)
    }
    else {

        const checkProject = await Project.findOne({ _id: projectId })
        if (!checkProject) return res.status(404).send("Project not found!")

        if (checkProject.researchType === "qualitative") {
            let newRoom;
            const projectOwner = await Client.findById(req.user._id).populate("user")
            const checkRoom = await Room.findOne({project:projectId});
            if(!checkRoom){
             newRoom = await new Room({ owner: req.user.user._id, title: checkProject.title, dateCreated: Date.now(), project: projectId }).save()
}
            mailUsers(users, checkProject.researchType, checkProject.title, req.user.user.name, !checkRoom?newRoom._id:checkRoom._id)

            users.map(async (user) => {
                const user_account = await User.findOne({ email: user.email }).lean()
                if (user_account.accountType !== "participant") return
                const participant_user = await Participants.findOne({ "user": mongoose.Types.ObjectId(user_account._id) }).lean()
                if (!participant_user) return
                
                const notification = await new Notification({
                    content: `${projectOwner.companyName} invited to join ${checkProject.title} research project`,
                    owner: participant_user._id,
                    projectId: checkProject._id,
                    type: "research-invite"
                }).save()
                console.log(notification);
            })

            return res.status(200).send(`Sent invite mail to ${users.length > 1 ? 'users' : "user"}!`)
        }
        else {
            const projectOwner = await Client.findById(req.user._id).populate("user")

            mailUsers(users, checkProject.researchType, checkProject.title, req.user.user.name, checkProject._id, "inviteParticipant", "Invitation to research project", checkProject.participantsCount)
            let totalNewParticipants = 0;
            await Promise.all(users.map(async (user) => {
                const user_account = await User.findOne({ email: user.email }).lean()
                if (user_account.accountType !== "participant") return
                const participant_user = await Participants.findOne({ "user": mongoose.Types.ObjectId(user_account._id) }).lean()
                if (!participant_user) return
                
                const notification = await new Notification({
                    content: `${projectOwner.companyName} invited to join ${checkProject.title} research project`,
                    owner: participant_user._id,
                    projectId: checkProject._id,
                    type: "research-invite"
                }).save()
                console.log(notification);
                const participantAlreadyInProject = await ParticipantProjects.findOne({ participant: participant_user._id, project: checkProject._id });
                if (participantAlreadyInProject) {
                    if (quanType === "surveys") {
                        const matchingSurvey = await Survey.findById(quantItemId);
                        const userAlreadyInProjectSurvey = await Survey.findOne({ refToClientSurveyQuestions: matchingSurvey._id, project: matchingSurvey.project, participantRef: participant_user._id });
                        if (!matchingSurvey) return;
                        if (userAlreadyInProjectSurvey) return;

                        const newParticipantSurvey = new Survey({
                            project: matchingSurvey.project,
                            title: matchingSurvey.title,
                            ownerType: "participant",
                            participantRef: participant_user._id,
                            refToClientSurveyQuestions: matchingSurvey._id,
                            duration: matchingSurvey.duration,
                        })

                        await newParticipantSurvey.save();
                    }
                    if (quanType === "polls") {
                        const matchingPoll = await Poll.findById(quantItemId);
                        const userAlreadyInProjectPoll = await Poll.findOne({ refToClientPollQuestions: matchingPoll._id, project: matchingPoll.project, participantRef: participant_user._id });
                        if (!matchingPoll) return;
                        if (userAlreadyInProjectPoll) return

                        const newParticipantPoll = new Poll({
                            project: matchingPoll.project,
                            title: matchingPoll.title,
                            ownerType: "participant",
                            participantRef: participant_user._id,
                            refToClientPollQuestions: matchingPoll._id,
                            rewards: matchingPoll.rewards,
                        })
                        await newParticipantPoll.save();
                    }
                    if (quanType === "trivias") {
                        const matchingTrivia = await Trivia.findById(quantItemId);
                        const userAlreadyInProjectTrivia = await Trivia.findOne({ refToClientTriviaQuestions: matchingTrivia._id, project: matchingTrivia.project, participantRef: participant_user._id });
                        if (!matchingTrivia) return;
                        if (userAlreadyInProjectTrivia) return

                        const newParticipantTrivia = new Trivia({
                            project: matchingTrivia.project,
                            title: matchingTrivia.title,
                            ownerType: "participant",
                            answers: matchingTrivia.answers,
                            participantRef: participant_user._id,
                            refToClientTriviaQuestions: matchingTrivia._id,
                            rewards: matchingTrivia.rewards,
                        })
                        await newParticipantTrivia.save();
                    }
                    if (quanType === "questionnaires") {
                        const matchedQuestionnaire = await Questionnaire.findById(quantItemId);
                        const userAlreadyInProjectQuestionnaire = await Questionnaire.findOne({ refToClientQuestionnaireQuestions: matchedQuestionnaire._id, project: matchedQuestionnaire.project, participantRef: participant_user._id });
                        if (!matchedQuestionnaire) return;
                        if (userAlreadyInProjectQuestionnaire) return

                        const newParticipantQuestionnaire = new Questionnaire({
                            project: matchedQuestionnaire.project,
                            title: matchedQuestionnaire.title,
                            ownerType: "participant",
                            participantRef: participant_user._id,
                            refToClientQuestionnaireQuestions: matchedQuestionnaire._id,
                            duration: matchedQuestionnaire.duration,
                        })
                        await newParticipantQuestionnaire.save();
                    }
                    
                    return
                }

                const newParticipantProject = new ParticipantProjects({
                    participant: participant_user._id,
                    project: checkProject._id,
                    title: checkProject.title,
                    goal: checkProject.goal,
                    researchType: checkProject.researchType,
                })
                if (checkProject.startDate) newParticipantProject.startDate = checkProject.startDate;
                if (checkProject.endDate) newParticipantProject.endDate = checkProject.endDate;
                
                await newParticipantProject.save();
                totalNewParticipants += 1;

                await new Notification({
                    content: `${user.name ? user.name : "A new user"} has joined ${checkProject.title} research project`,
                    owner:  checkProject.owner,
                    projectId: checkProject._id,
                    type: "research-join",
                }).save()

                if (quanType === "surveys") {
                    const matchingSurvey = await Survey.findById(quantItemId);
                    const userAlreadyInProjectSurvey = await Survey.findOne({ refToClientSurveyQuestions: matchingSurvey._id, project: matchingSurvey.project, participantRef: participant_user._id });
                    if (!matchingSurvey) return;
                    if (userAlreadyInProjectSurvey) return

                    const newParticipantSurvey = new Survey({
                        project: matchingSurvey.project,
                        title: matchingSurvey.title,
                        ownerType: "participant",
                        participantRef: participant_user._id,
                        refToClientSurveyQuestions: matchingSurvey._id,
                        duration: matchingSurvey.duration,
                    })
                    await newParticipantSurvey.save();
                }
                if (quanType === "polls") {
                    const matchingPoll = await Poll.findById(quantItemId);
                    const userAlreadyInProjectPoll = await Poll.findOne({ refToClientPollQuestions: matchingPoll._id, project: matchingPoll.project, participantRef: participant_user._id });
                    if (!matchingPoll) return;
                    if (userAlreadyInProjectPoll) return

                    const newParticipantPoll = new Poll({
                        project: matchingPoll.project,
                        title: matchingPoll.title,
                        ownerType: "participant",
                        participantRef: participant_user._id,
                        refToClientPollQuestions: matchingPoll._id,
                        rewards: matchingPoll.rewards,
                    })
                    await newParticipantPoll.save();
                }
                if (quanType === "trivias") {
                    const matchingTrivia = await Trivia.findById(quantItemId);
                    const userAlreadyInProjectTrivia = await Trivia.findOne({ refToClientTriviaQuestions: matchingTrivia._id, project: matchingTrivia.project, participantRef: participant_user._id });
                    if (!matchingTrivia) return;
                    if (userAlreadyInProjectTrivia) return

                    const newParticipantTrivia = new Trivia({
                        project: matchingTrivia.project,
                        title: matchingTrivia.title,
                        ownerType: "participant",
                        answers: matchingTrivia.answers,
                        participantRef: participant_user._id,
                        refToClientTriviaQuestions: matchingTrivia._id,
                        rewards: matchingTrivia.rewards,
                    })
                    await newParticipantTrivia.save();
                }
                if (quanType === "questionnaires") {
                    const matchedQuestionnaire = await Questionnaire.findById(quantItemId);
                    const userAlreadyInProjectQuestionnaire = await Questionnaire.findOne({ refToClientQuestionnaireQuestions: matchedQuestionnaire._id, project: matchedQuestionnaire.project, participantRef: participant_user._id });
                    if (!matchedQuestionnaire) return;
                    if (userAlreadyInProjectQuestionnaire) return

                    const newParticipantQuestionnaire = new Questionnaire({
                        project: matchedQuestionnaire.project,
                        title: matchedQuestionnaire.title,
                        ownerType: "participant",
                        participantRef: participant_user._id,
                        refToClientQuestionnaireQuestions: matchedQuestionnaire._id,
                        duration: matchedQuestionnaire.duration,
                    })
                    await newParticipantQuestionnaire.save();
                }
            }))
            checkProject.participantsCount += totalNewParticipants;
            await checkProject.save();

            return res.status(200).send(`Sent invite mail to ${users.length > 1 ? 'users' : "user"}!`)
        }

    }
})

router.post("/send-invite-texts", clientAuth, async (req, res) => {
    
    const { numbers, projectId } = req.body;

    if (!numbers) return res.status(400).send("'numbers' required");
    if (!Array.isArray(numbers)) return res.status(400).send("'numbers' must be am array.");
    if (!projectId) return res.status(400).send("'projectId' required");
    
    if (!isMongooseIdValid(projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(projectId) });
    const projectOwner = await Client.findById(req.user._id).populate("user");

    if (!existingProject) return res.status(404).send("Project not found");

    smsService(`${projectOwner.companyName} has invited you to participate in ${existingProject.title}`, numbers);
    return res.status(200).send(`Successfully send invite texts to ${numbers.length} people.`);

})

router.get("/projects/:projectId/get-analytics", clientAuth, async (req, res) => {

    if (!isMongooseIdValid(req.params.projectId)) return res.status(400).send("Invalid project id provided");

    const existingProject = await Project.findOne({ owner: req.user._id, _id: mongoose.Types.ObjectId(req.params.projectId) });
    if (!existingProject) return res.status(404).send("Project not found");

    // getting all polls
    const polls = await Poll.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-poll-choices",
                localField: "_id",
                foreignField: "poll_id",
                as: "polls",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // getting all trivia
    const trivias = await Trivia.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-trivia-questions",
                localField: "_id",
                foreignField: "trivia_id",
                as: "trivias",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // getting all surveys
    const surveys = await Survey.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-questions",
                localField: "_id",
                foreignField: "surveyId",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    // getting all questionnaires
    const questionnaires = await Questionnaire.aggregate([
        {
            $match: { $and: [{ project: existingProject._id }, { ownerType: "client" }] }
        },
        {
            $lookup: {
                from: "survey-questionnaire-questions",
                localField: "_id",
                foreignField: "questionnaireId",
                as: "questions",
            }
        },
        { $sort: { "createdAt": -1 } },
    ]);

    function getPollData(data) {
        let res = []
        data.map(poll => {
            title = poll.title
            labels = poll.polls.map(singlePoll => singlePoll.pollChoice.pollOption)
            data = poll.polls.map(singlePoll => singlePoll.pollChoice.countFor)
            total = data.reduce((prev, next) => prev + next, 0)

            let outputData = {
                title,
                labels,
                data,
                total
            }
            res.push(outputData)
            return outputData
        })
        return res
    }

    function getTriviaData(data) {
        let res = []
        data.map(async (trivia) => {
            title = trivia.title
            label = "Score Summary"
            labels = trivia.trivias.map(singleTrivia => {
                let scores = []
                let score = 0
                singleTrivia.questions.options.map(() => {
                    scores.push(score)
                    score += 1
                })
                scores.push(singleTrivia.questions.options.length)
                return scores
            })

            data = await Promise.all(trivia.trivias.map(async (singleTrivia) => {
                const participantAnswers = await ParticipantQuantitativeActivity.find({ refToQuestion: singleTrivia.trivia_id }).lean()
                let scoreCount = new Array(labels[0].length).fill(0)
                participantAnswers.map(answer => {
                    scoreCount[answer.score] += 1
                })
                console.log('data', scoreCount);
                return scoreCount
            }))
            console.log('labels', labels);
            let outputData = {
                title,
                label,
                labels: labels.flat(),
                data: data.flat(),
            }
            res.push(outputData)
            return outputData
        })
        return res
    }

    async function getSurveyOrQuestionnaireDataForCharts(data, typeOfQuantitativeResearch) {
        let result = await Promise.all(data.map(async (dataItem) => {
            if (!dataItem.questions) return

            let outputData = await Promise.all(dataItem.questions.map(async (question) => {
                const participantAnswers = await ParticipantQuantitativeActivity.find({ refToQuestion: dataItem._id, typeOfQuantitativeResearch: typeOfQuantitativeResearch, questions: question._id.toString() }).lean()
                const partipantFileAnswers = await ParticipantQuantitativeFile.find({ question: question._id.toString() });

                let outputDataObj = {
                    answers: [],
                    labels: [],
                    datasets: [],
                }

                participantAnswers.forEach(answer => {
                    let questionIndex = answer.questions.findIndex(foundQuestion => foundQuestion === question._id.toString());
                    let answerr = answer.answers[questionIndex];
                    outputDataObj.answers.push(answerr)
                })

                if (question.type === 'singleOpen' || question.type === 'multipleOpen') return {
                    textType: true,
                    question: question.text,
                    answers: outputDataObj.answers,
                }

                if (question.type === 'upload') return {
                    uploadType: true,
                    question: question.text,
                    answers: partipantFileAnswers,
                }

                // console.log("question ->", question._id.toString())
                // console.log("answers-> ", participantAnswers)

                let totalCountOfAnswers = outputDataObj.answers.reduce((allAnswers, label) => {
                    const currCount = allAnswers[label] ?? 0;
                    return {
                        ...allAnswers,
                        [label]: currCount + 1,
                    };
                }, {});

                let datasetObj = {
                    label: question.text,
                    data: Object.values(totalCountOfAnswers),
                }

                outputDataObj.labels = Object.keys(totalCountOfAnswers);
                outputDataObj.datasets = [datasetObj];

                delete outputDataObj.answers;

                // console.log('answer count -> ', totalCountOfAnswers)
                // console.log('dataset obj -> ', datasetObj)
                // console.log("data obj -> ", outputDataObj)

                return outputDataObj
            }))

            return { title: dataItem.title, chartData: outputData.filter(res => res) }
        }))
        return result
    }

    const pollData = getPollData(polls)
    const triviaData = getTriviaData(trivias)
    const surveyData = await getSurveyOrQuestionnaireDataForCharts(surveys, quantitativeResearchTypes.survey);
    const questionnaireData = await getSurveyOrQuestionnaireDataForCharts(questionnaires, quantitativeResearchTypes.questionnaire);
    // console.log("poll data", pollData);
    // console.log("survey chart info->", surveyData)
    // console.log("questionnaire chart info", questionnaireData)

    return res.status(200).send({
        surveyData,
        questionnaireData,
        pollData,
        triviaData
    });

})

// @params id valid project id
router.get("/group-messages/:id", validateObjectId, async (req, res) => {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).send("Project not found!")
    const room = await Room.findOne({ project: project._id })
    if (!room) return res.status(404).send("Room not found!")
    const groupMessages = await GroupMessages.find({ room: room._id })

    if (groupMessages.length > 0) {
        return res.status(200).send(groupMessages)
    } else {
        console.log("No group message")
        return res.status(200).send(groupMessages);
    };
})

router.get("/notifications", clientAuth, async (req, res) => {
    if (req.user) {
        // console.log(req.user)
        const notifications = await Notification.find({ owner: req.user._id, read: false }).sort({ createdAt: 'desc' })
        // console.log('notifications', notifications);
        return res.status(200).send(notifications)
    }
    else {
        return res.status(401).send("Not authenticated!");
    }

})

router.get("/notifications/:id", clientAuth, async (req, res) => {
    if (req.user) {
        // console.log(req.user)
        const notification = await Notification.findById(req.params.id)
        // console.log('notifications', notifications);
        if (!notification) {
            res.status(404).send("Not found!");
        }
        notification.read = true
        await notification.save()
        return res.status(200).send(notification)
    }
    else {
        return res.status(401).send("Not authenticated!");
    }

})
// @params id 
// valid project id
router.get("/project-participants/:id", [clientAuth, validateObjectId], async (req, res) => {
    const projectParticipants = await ParticipantProjects.find({ project: req.params.id });
    if (projectParticipants.length === 0) return res.status(200).send([]);
    return res.status(200).send(projectParticipants)
})

router.get("/reports/get-reports", clientAuth, async (req, res) => {
    // getting all reports
    const reports = await Report.aggregate([{
        $match: { owner: req.user._id }
    },
    { $lookup: { from: "report-datas", localField: "_id", foreignField: "reportId", as: "data", } },
    { $sort: { "createdAt": -1 } },
    ]);

    // getting chart data or tabular data
    async function getChartOrTabularData(reportData) {
        let result = await Promise.all(reportData.map(async (report) => {
            let formattedData = await Promise.all(report.data.map(async (dataItem) => {
                if (dataItem.dataType === "Doughnut" || dataItem.dataType === "Polls" || dataItem.dataType === "Bar" || dataItem.dataType === "Line" || dataItem.dataType === "Scatter" || dataItem.dataType === "Radar" || dataItem.dataType === "Area" || dataItem.dataType === "Sunburst" || dataItem.dataType === "Box" || dataItem.dataType === "Surface" || dataItem.dataType === "Funnel" || dataItem.dataType === "Stock" || dataItem.dataType === "Waterfall" || dataItem.dataType === "Treemap" || dataItem.dataType === "Tables" || dataItem.dataType === "Text Analysis Data") {
                    const subData = await ReportSubData.find({ reportDataId: dataItem._id });
                    subData.forEach(subDataItem => {
                        dataItem["datasets"] = [];
                        let datasetObj = {};

                        datasetObj.label = subDataItem.label;
                        datasetObj.data = subDataItem.data;
                        dataItem.datasets.push(datasetObj);
                    })
                    return dataItem
                }
                if (dataItem.dataType === "Cross Tabulation Data" || dataItem.dataType === "Descriptive Statistics" || dataItem.dataType === "Correlation" || dataItem.dataType === "Regression") {
                    const subData = await ReportSubData.find({ reportDataId: dataItem._id });
                    let tableData = [];
                    
                    if (dataItem.multipleTables) {
                        for (let i = 1; i <= dataItem.numberOfTables; i++) {
                            const singleTable = subData.filter(data => data.tableNumber === i);
                            let miniDataTable = [];

                            singleTable.forEach(tableData => {
                                let tableObj = {};
        
                                tableObj[tableData.tableColumnKey] = tableData.tableColumnValue;
                                miniDataTable.push(tableObj);
                            });
                            tableData.push(miniDataTable)
                        }
                        dataItem["tableData"] = tableData;
                        return dataItem
                    }
                    subData.forEach(subDataItem => {
                        let tableObj = {};

                        tableObj[subDataItem.tableColumnKey] = subDataItem.tableColumnValue;
                        tableData.push(tableObj);
                    })
                    dataItem["tableData"] = tableData;
                    return dataItem
                }
                if (dataItem.dataType === "File Data") {
                    const subData = await ReportSubData.find({ reportDataId: dataItem._id });
                    dataItem.answers = subData;
                    return dataItem
                }
                return dataItem
            }))
            report.data = formattedData;
            return report
        }))
        return result.flat();
    }

    const reportsDataWithChartOrTabularDataIncluded = await getChartOrTabularData(reports);

    return res.status(200).send(reportsDataWithChartOrTabularDataIncluded)
})

router.post("/reports/save-report", clientAuth, async (req, res) => {
    const validReportDetails = validateReport(req.body);
    if (validReportDetails.error) return res.status(400).send(validReportDetails.error.details[0].message);

    const { title, data, researchType } = req.body;

    if (data.length === 0) return res.status(400).send("'data' must have at least one item.")
    const allValidData = data.every(dataItem => {
        if (!dataItem.dataType) return false
        if (dataItem.dataType.length < 1) return false
        return true;
    });
    if (!allValidData) return res.status(400).send("Each item in 'data' must have a 'dataType' at least 1 character long.")

    const newReport = new Report({
        title: title,
        owner: req.user._id,
        researchType: researchType,
    });

    data.forEach(async (dataItem) => {
        if (dataItem.dataType === "Word Cloud" || dataItem.dataType === "Heat Map" || dataItem.dataType === "Cluster Chart" || dataItem.dataType === "Conjoint Chart" || dataItem.dataType === "Max Difference Chart") {
            const newReportData = new ReportData({
                reportId: newReport._id,
                dataType: dataItem.dataType,
                imgStr: dataItem.imgStr,
            })
            if (dataItem.title) newReportData.title = dataItem.title;
            await newReportData.save();
        }
        if (dataItem.dataType === "Text Type") {
            let textData = dataItem.data;
            textData.forEach(async (data) => {
                const newReportData = new ReportData({
                    reportId: newReport._id,
                    dataType: dataItem.dataType,
                    textType: true,
                    question: data.question,
                    answers: data.answers,
                    title: dataItem.title,
                })
                await newReportData.save();
            })
        }
        if (dataItem.dataType === "File Data") {
            let fileData = dataItem.data;
            fileData.forEach(async (data) => {
                const newReportData = new ReportData({
                    reportId: newReport._id,
                    dataType: dataItem.dataType,
                    uploadType: true,
                    title: dataItem.title,
                    question: data.question,
                })
                
                if (!data.answers) return newReportData.save();

                data.answers.forEach(async (fileDataItem) => {
                    const newReportSubData = new ReportSubData({
                        reportDataId: newReportData._id,
                        typeOfFile: fileDataItem.typeOfFile,
                        fileName: fileDataItem.fileName,
                        fileId: fileDataItem.fileId,
                        fileUrl: fileDataItem.fileUrl,
                    })
                    await newReportSubData.save();
                })
                await newReportData.save();
            })
        }
        if (dataItem.dataType === "Cross Tabulation Data" || dataItem.dataType === "Descriptive Statistics" || dataItem.dataType === "Correlation" || dataItem.dataType === "Regression") {
            let tableData = dataItem.tableData;
            try {
                tableData = JSON.parse(tableData);
                if (typeof tableData === "object") {
                    tableData = tableData.map(item => JSON.parse(item))
                    const newReportData = new ReportData({
                        reportId: newReport._id,
                        dataType: dataItem.dataType,
                        tableType: true,
                        multipleTables: true,
                        numberOfTables: tableData.length,
                        rowNameData: dataItem.rowNameData,
                        title: dataItem.title,
                    })
                    tableData.forEach((item, index) => {
                        item.map(async (_) => {
                            for (const [key, value] of Object.entries(_)) {
                                const newReportSubData = new ReportSubData({
                                    reportDataId: newReportData._id,
                                    tableColumnKey: key,
                                    tableColumnValue: value,
                                    tableNumber: index + 1,
                                })
                                console.log(newReportSubData)
                                await newReportSubData.save();
                            }
                        })
                    })
                    await newReportData.save();

                    return
                }
                tableData = JSON.parse(tableData);
                if (typeof tableData === "string") tableData = JSON.parse(tableData);
                const newReportData = new ReportData({
                    reportId: newReport._id,
                    dataType: dataItem.dataType,
                    tableType: true,
                    rowNameData: dataItem.rowNameData,
                    title: dataItem.title,
                })
                tableData.forEach(async (item) => {
                    if (typeof item === "string") item = JSON.parse(item);
                    if (Array.isArray(item)){
                        item.forEach(async(miniItem) => {
                            for (const [key, value] of Object.entries(miniItem)) {
                                const newReportSubData = new ReportSubData({
                                    reportDataId: newReportData._id,
                                    tableColumnKey: key,
                                    tableColumnValue: value,
                                })
                                await newReportSubData.save();
                            }
                        })
                        return
                    }
                    for (const [key, value] of Object.entries(item)) {
                        const newReportSubData = new ReportSubData({
                            reportDataId: newReportData._id,
                            tableColumnKey: key,
                            tableColumnValue: value,
                        })
                        await newReportSubData.save();
                    }
                });
                await newReportData.save();
            } catch (error) {
                console.log(error)
            }
        }
        if (dataItem.dataType === "Doughnut" || dataItem.dataType === "Polls" || dataItem.dataType === "Bar" || dataItem.dataType === "Line" || dataItem.dataType === "Scatter" || dataItem.dataType === "Radar" || dataItem.dataType === "Area" || dataItem.dataType === "Sunburst" || dataItem.dataType === "Box" || dataItem.dataType === "Surface" || dataItem.dataType === "Funnel" || dataItem.dataType === "Stock" || dataItem.dataType === "Waterfall" || dataItem.dataType === "Treemap" || dataItem.dataType === "Tables" || dataItem.dataType === "Text Analysis Data") {
            const newReportData = new ReportData({
                reportId: newReport._id,
                dataType: dataItem.dataType,
                title: dataItem.title,
                total: dataItem.total,
                labels: dataItem.labels,
            })
            if (!dataItem.datasets) {
                const newReportSubData = new ReportSubData({
                    reportDataId: newReportData._id,
                    label: dataItem.title,
                    data: dataItem.data,
                })
                await newReportSubData.save();
            }
            if (dataItem.datasets) {
                dataItem.datasets.forEach(async (item) => {
                    const newReportSubData = new ReportSubData({
                        reportDataId: newReportData._id,
                        label: item.label,
                        data: item.data,
                    })
                    await newReportSubData.save();
                })
            }
            await newReportData.save();
        }
    })
    await newReport.save();

    return res.status(200).send(newReport);
})

router.post("/reports/delete-report/:reportId", clientAuth, async (req, res) => {
    if (!req.params.reportId) return res.status(400).send("Report id is required.");
    if (!isMongooseIdValid(req.params.reportId)) return res.status(400).send("Invalid report id provided.");

    await Report.findByIdAndDelete(req.params.reportId);

    const reportsData = await ReportData.find({ reportId: req.params.reportId });
    reportsData.forEach(async (reportData) => {
        await ReportSubData.deleteMany({ reportDataId: reportData._id });
        await ReportData.findByIdAndDelete(reportData._id);
    })

    return res.status(200).send("Successfully deleted report!")
})

module.exports = router;


