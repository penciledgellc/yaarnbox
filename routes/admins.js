const express = require("express");
const router = express.Router();
const Admin = require("../models/admin")
const { validateRequestBody, generateHashedPassword, generateAuthToken, validateAdmin, uploadFile, deleteUploadedFile, deleteFile } = require("../utils/user")
const bcrypt = require("bcrypt");
const { adminAuth } = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const _ = require("lodash");
const User = require("../models/user");
const { Project: Projects } = require("../models/project");
const Transactions = require("../models/paymentHistory");
const { ParticipantProjects: ParticipantsProjects } = require("../models/participantProjects")

const requiredProperty = ["_id", "name", "email"]

const createAdminUser = async (req, res) => {
    const { error } = validateRequestBody(req.body, null, null, null)
    if (error) return res.status(400).send(error.details[0].message);

    let user = await Admin.findOne({ email: req.body.email })
    if (user) return res.status(400).send("Email already registered!")

    user = new Admin(_.pick(req.body, ["name", "email", "password"]))

    user.password = await generateHashedPassword(user.password)
    await user.save();

    return res.status(201).send(_.pick(user, requiredProperty))
}

router.post("/pcdev8/signup", async (req, res) => {
    await createAdminUser(req, res);
})

router.post("/create-admin-user", adminAuth, async (req, res) => {
    await createAdminUser(req, res);
})

router.post("/login", async (req, res) => {
    const { error } = validateRequestBody(null, req.body, null, null)
    if (error) return res.status(400).send(error.details[0].message);

    const user = await Admin.findOne({ email: req.body.email });
    if (!user) return res.status(404).send("User not found!")

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(400).send("Invalid email or password");

    const token = generateAuthToken(user._id, "admin", process.env.ADMIN_KEY)
    return res
        .header("auth-token", token)
        .header("access-control-expose-headers", "auth-token")
        .status(200)
        .send(_.pick(user, requiredProperty))
})


router.get("/profile", adminAuth, async (req, res) => {
    if (req.user) {
        return res.status(200).send(_.pick(req.user, [...requiredProperty, "image"]))
    }
})

router.get("/all-users", adminAuth, async (req, res) => {
    const users = await User.find({ accountVerified: true, accountConfigured: true }).select("-password"); //add subUser:false
    return res.status(200).send(!users ? [] : users);
})

router.get("/all-projects", adminAuth, async (req, res) => {
    const projects = await Projects.find({}).populate({
        path: "owner",
        populate: [{
            path: "user",
            select: ["name", "email", "_id"]
        }]
    });
    return res.status(200).send(!projects ? [] : projects);
})

router.get("/all-transactions", adminAuth, async (req, res) => {
    const transactions = await Transactions.find({}).populate({
        path: "client",
        select: "user",
        populate: [{
            path: "user",
            select: ["name", "email", "_id"]
        }]
    })
    return res.status(200).send(!transactions ? [] : transactions);
})

router.get("/all-participants-projects", adminAuth, async (req, res) => {
    const participantsProjects = await ParticipantsProjects.find({}).populate({
        path: "participant",
        select: "user",
        populate: [{
            path: "user",
            select: ["name", "email", "_id"]
        }]
    });
    return res.status(200).send(!participantsProjects ? [] : participantsProjects)
})

router.get("/point-rate",adminAuth,async(req,res)=>{
    const super_admin = await Admin.findOne({ email:"admin@penciledge.net" });
    return res.status(200).send(!super_admin.pointRate?{rate:5}:{rate:super_admin.pointRate})
})

router.put("/profile", adminAuth, async (req, res) => {
    const { error } = validateAdmin(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const admin = await Admin.findById(req.user._id).select("-password");
    admin.email = req.body.email;
    admin.name = req.body.name;
    await admin.save()

    return res.status(200).send(admin);
})

router.put("/update-password", adminAuth, async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.user._id);

    const validPassword = await bcrypt.compare(oldPassword, admin.password);
    if (!validPassword) return res.status(409).send("Current password is incorrect!");

    admin.password = await generateHashedPassword(newPassword)
    await admin.save()

    return res.status(201).send("Password successfully updated!");
})

router.put("/profile-image", [adminAuth, upload.single("image")], async (req, res) => {
    const admin = await Admin.findById(req.user._id).select("-password");
    if (!req.file) return res.status(400).send('Please upload a file!')

    async function uploadAndPerformUpdate() {
        const { secure_url, public_id } = await uploadFile(req.file.path)
        if (secure_url && public_id) {
            admin.image = secure_url;
            admin.image_id = public_id;
            await admin.save();
            await deleteFile(req.file.filename)
            return res.status(200).send(admin)
        }
        return res.status(500).send("Couldn't upload file")
    }

    if (admin.image) {
        await deleteUploadedFile(admin.image_id);
        await uploadAndPerformUpdate()
    } else {
        await uploadAndPerformUpdate()
    }
})

router.put("/point-rate",adminAuth, async (req, res) => {
    const { point_rate } = req.body,
        point_rate_num = Number(point_rate);
    const email = "admin@penciledge.net";
    const message = 'Successfully updated the point rate!';
    let super_admin = await Admin.findOne({ email });
    if (!super_admin) {
        await new Admin.save({
            name: "Penciledge",
            password: "12345",
            email,
            pointRate: point_rate_num
        }).save()
        return res.status(200).send({rate:point_rate_num})
    } else {
        super_admin.pointRate = point_rate_num;
        await super_admin.save();
        return res.status(201).send({rate:point_rate_num})
    }
});








module.exports = router;