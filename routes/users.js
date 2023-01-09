const express = require("express");
const router = express.Router();
const User = require("../models/user");
const { validateRequestBody, generateHashedPassword,
    generateAuthToken, generateVerificationCode,
    generateResetPasswordToken, deleteUploadedFile, uploadFile, deleteFile, isMongooseIdValid } = require("../utils/user")
const _ = require("lodash");
const bcrypt = require("bcrypt");
const emailService = require("../services/emailService");
const validateObjectId = require("../middlewares/validateObjectId")
const { userAuth, clientAuth, participantAuth } = require("../middlewares/auth");
const upload = require("../middlewares/upload")
const RoomParticipant = require("../models/roomParticipants")
const GroupMessage = require("../models/groupMessage");
const { Report } = require("../models/report");
const { ReportSubData } = require("../models/reportsSubData");
const { default: mongoose } = require("mongoose");
const Joi = require("joi");
const Demo = require('../models/demo')
const {User:Client} = require("../models/client");
const Room = require("../models/room")
const {Types:{ObjectId}} = require("mongoose")


router.post("/signup", async (req, res) => {
    const { error } = validateRequestBody(req.body, null, null, null);
    if (error) return res.status(400).send(error.details[0].message);

    //checks if user already exists
    let user = await User.findOne({ email: req.body.email });
    if (user) return res.status(400).send("Email already registered !");

    //all values of req.body sent to DB
    const { name, email, password } = req.body;

    user = new User({
        name, email, password,
        verificationCode: generateVerificationCode().code,
        verificationCodeExpires: generateVerificationCode().expires

    })

    //hashing passwords 
    user.password = await generateHashedPassword(user.password);
    await user.save();

    console.log("meetId-->", req.body)
    //mail user
    emailService(user.email, {
        verificationCode: user.verificationCode,
        subject: "Your account has been created!",
        template: "verifyAccount",
        name: user.name,
        meetId: req.body.meetId,
    })
    console.log("Mail user");
    return res.status(200).send(_.pick(user, ["_id", "name", "email",
        "accountConfigured", "accountVerified", "accountType"]))
})

router.post("/login", async (req, res) => {
    const { error } = validateRequestBody(null, req.body, null, null);
    if (error) return res.status(400).send(error.details[0].message);

    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(404).send("User not found!")

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(400).send("Invalid email or password");
    else {

        let token;

        if(user.client){
            console.log("client's user")
            const client = await Client.findById(user.client).populate('user')
            if(!client) return res.status(200).send("Something went wrong!")
token  = generateAuthToken(client.user._id,"client",process.env.CLIENT_KEY,true,user._id);
        }else{
            console.log("not client's user")
 //returns user's JWT
 token = generateAuthToken(user._id, user.accountType,
    user.accountType === "new" ? process.env.USER_KEY : user.accountType === "client" ?
        process.env.CLIENT_KEY : process.env.PARTICIPANT_KEY, user.accountConfigured);
        }
       

        return res
            .header("auth-token", token)
            .header("access-control-expose-headers", "auth-token")
            .status(200)
            .send(_.pick(user, ["_id", "name", "email", "accountType", "accountConfigured", "accountVerified"]))
    }
})

router.get("/verify-account/:verificationCode", async (req, res) => {

    const user = await User.findOne({
        verificationCode: req.params.verificationCode,
        verificationCodeExpires: { $gt: Date.now() }
    });

    if (!user) return res.status(404).send("Invalid token provided or user with token not found");

    user.verificationCode = null;
    user.accountVerified = true;

    await user.save();

    const token = generateAuthToken(user._id, user.accountType, process.env.USER_KEY, user.accountConfigured);

    return res
        .header("auth-token", token)
        .header("access-control-expose-headers", "auth-token")
        .status(200)
        .send("Successfully verified account!");

});

router.get("/reset-password/:email", async (req, res) => {

    const { error } = validateRequestBody(null, null, { email: req.params.email }, null)

    if (error) return res.status(400).send(error.details[0].message);

    const existingClient = await User.findOne({ email: req.params.email });

    if (!existingClient) return res.status(404).send("Email not registered.");

    existingClient.resetPasswordToken = generateResetPasswordToken().token;
    existingClient.resetPasswordTokenExpires = generateResetPasswordToken().expires;

    await existingClient.save();
    console.log(existingClient.resetPasswordToken)
    emailService(existingClient.email, {
        name: existingClient.name,
        code: existingClient.resetPasswordToken,
        subject: "Reset passsword",
        template: "forgotPassword",
        user: existingClient._id
    })
    return res.status(200).send("Check your mail to reset password.");

});

router.put("/reset-password/:token", async (req, res) => {

    const { error: passwordError } = validateRequestBody(null, null, null, req.body)
    if (passwordError) return res.status(400).send(passwordError.details[0].message);

    const clientWithEmailAndToken = await User.findOne({
        resetPasswordToken: req.params.token,
        resetPasswordTokenExpires: { $gt: Date.now() }
    });

    if (!clientWithEmailAndToken) return res.status(404)
        .send("User with token not found or password link has expired.");

    clientWithEmailAndToken.password = await generateHashedPassword(req.body.password);
    clientWithEmailAndToken.resetPasswordToken = null;
    clientWithEmailAndToken.resetPasswordExpires = null;

    await clientWithEmailAndToken.save();

    return res.status(200).send("Password successfully updated!");

});

router.get("/new/profile", userAuth, async (req, res) => {
    if (req.user) {
        return res.status(200).send({ user: req.user })
    }
})

function authUser(req, res, next) {
    if (req.params.accountType === "client") return clientAuth(req, res, next)
    else if (req.params.accountType === "participant") return participantAuth(req, res, next)
}


router.put("/update-password/:accountType", authUser, async (req, res) => {
    const user = await User.findById(req.user.user._id)
    if (!user) return res.status(404).send('User not found!')

    const { newPassword, oldPassword } = req.body;

    const validPassword = await bcrypt.compare(oldPassword, user.password);
    if (!validPassword) return res.status(409).send("Current password is incorrect!");

    user.password = await generateHashedPassword(newPassword)
    await user.save()
    return res.status(201).send('Password updated successfully!')
})

router.post("/upload-message-file/:accountType", [authUser, upload.single("file")], async (req, res) => {
    const data = await uploadFile(req.file.path)
    await deleteFile(req.file.filename)
    return res.status(200).send({ id: data.public_id, url: data.secure_url })
})

// @params id valid room ID
router.get("/room-group-message/:accountType/:id", [authUser, validateObjectId], async (req, res) => {
    const messages = await GroupMessage.find({ room: req.params.id });
    console.log("group-messages",messages)
    if (!messages) {
        console.log("no-group-messages")
        return res.status(200).send([])}
    if (messages.length >= 1) {
        console.log("first message block ran")
        return res.status(200).send(messages)
    } else {
        console.log("first message block ran")
        return res.status(200).send([]);
    }
})



router.get("/external-user/reports/get-report/:reportId", async (req, res) => {
    if (!isMongooseIdValid(req.params.reportId)) return res.status(400).send("Invalid report id passed");

    // getting the report that matches the passed 'reportId'
    const reports = await Report.aggregate([{
        $match: { _id: mongoose.Types.ObjectId(req.params.reportId) }
    },
    { $lookup: { from: "report-datas", localField: "_id", foreignField: "reportId", as: "data", } },
    ]);

    if (reports.length === 0) return res.status(404).send("Report not found");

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
                if (dataItem.dataType === "Cross Tabulation Data" || dataItem.dataType === "Descriptive Statistics" ||  dataItem.dataType === "Correlation" || dataItem.dataType === "Regression") {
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
    return res.status(200).send(reportsDataWithChartOrTabularDataIncluded[0]);
})

router.post("/book-demo", async (req, res) => {

    function validate(data) {
        const field = Joi.string().required().min(3);
        const schema = Joi.object({
            first_name: field,
            last_name: field,
            email: field.email(),
            company: field,
            phone: field,
            message: field
        })
        return schema.validate(data)
    }
    const { first_name, last_name, email, company, message, phone } = req.body;
    const { error } = validate(req.body)
    if (error) return res.status(400).send(error.details[0].message)

    await new Demo(req.body).save()

    emailService("oluwaseyi@pierrine-consulting.com", {
        first_name,
        last_name,
        email,
        company,
        message,
        phone,
        template: "bookDemo",
        subject: "Booked a Demo"
    })
    return res.status(200).send('Successfully booked a demo!')
})


// @params id valid room id
router.post("/check-room-status/:accountType",authUser,async(req,res)=>{
    const rooms = await Room.find({owner:req.user.user._id});
    if(req.body.projectId){
        console.log("first status ran")
        console.log(rooms)
        const conf_room = await Room.findOne({project:req.body.projectId})
      //  rooms.find(x=>x.project===ObjectId(req.body.projectId));
        if(!conf_room) return res.send({inSession:true, done:false}) 
        if(conf_room.inSession) return res.send({inSession:true, done:conf_room.done})
        else return res.send({inSession:false,done:conf_room.done})
    }    

    console.log("second status ran")
    const room = await Room.findById(req.body.roomId)
    //rooms.find(x=>x._id===ObjectId(req.body.roomId))
    if(!room) return res.status(404).send('Room not found!')
    if(room.inSession) return res.send({inSession:true, done:room.done})
    else return res.send({inSession:false,done:room.done})

   
})




module.exports = router;