const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const { clientAuth } = require("../middlewares/clientAuth");
const { validateNewClient, Client, validateClient } = require("../models/client");
const { generateVerificationToken, generateAuthToken, generatePasswordResetToken } = require("../utils/users");

router.post("/signup", async(req, res) => {

    const validDetails = validateNewClient(req.body);

    if (validDetails.error) return res.status(400).send(validDetails.error.details[0].message);

    const existingClient = await Client.findOne({ email: validDetails.value.email });

    if (existingClient) return res.status(409).send("Email already registered. Signin instead.");

    const hashAndSaltedPassword = await bcrypt.hash(validDetails.value.password, 10);

    const newClient = new Client({
        name: validDetails.value.name,
        email: validDetails.value.email,
        password: hashAndSaltedPassword,
    })

    newClient.verificationToken = generateVerificationToken(newClient.email, newClient._id, process.env.client_key);

    await newClient.save();    

    return res.status(200).send("Account successfully created");

});

router.post("/signin", async (req, res) => {
    const validClientDetails = validateClient({ user: req.body });

    if (validClientDetails.error) return res.status(400).send(validClientDetails.error.details[0].message);

    const existingClient = await Client.findOne({ email: validClientDetails.value.email });

    if (!existingClient) return res.status(404).send("Email not found. Register?");

    const isCorrectPassword = await bcrypt.compare(validClientDetails.value.password, existingClient.password);

    if (!isCorrectPassword) return res.status(401).send("Incorrect username or password");

    if (!existingClient.verified) return res.status(200).send("Account not yet verified");

    const generatedAccessToken = generateAuthToken(existingClient.email, existingClient._id, process.env.client_key);

    return res.status(200).json({ generatedAccessToken });

})

router.get("/profile", clientAuth, async(req, res) => {

    const existingClient = await Client.findById(req.user._id).select(["-_id", "name", "email", "accountType", "company"]);

    if (!existingClient) return res.status(404).send("User profile not found");

    return res.status(200).send(existingClient);

})

router.get("/verify-account/:verificationToken", async (req, res) => {

    const existingClientWithToken = await Client.findOne({ verificationToken: req.params.verificationToken });

    if (existingClientWithToken == null) return res.status(404).send("Invalid token provided or client with token not found");

    existingClientWithToken.verificationToken = null;
    existingClientWithToken.verified = true;

    await existingClientWithToken.save();

    return res.status(200).send("Successfully verified account!");

});


router.post("/reset-password", async (req, res) => {

    const validClientDetails = validateClient({ user: req.body, emailOnly: true });

    if (validClientDetails.error) return res.status(400).send(validClientDetails.error.details[0].message);

    const existingClient = await Client.findOne({ email: validClientDetails.value.email});

    if (!existingClient) return res.status(404).send("Email not registered.");

    existingClient.resetPasswordToken = generatePasswordResetToken().token;
    existingClient.resetPasswordExpires = generatePasswordResetToken().expires;

    await existingClient.save();

    return res.status(200).send("Request made to reset your password successful.");

});

router.post("/reset-password/:email/:token", async (req, res) => {
    
    const validClientDetails = validateClient({ user: { email: req.params.email, password: req.body.password } });

    if (validClientDetails.error) return res.status(400).send(validClientDetails.error.details[0].message);
    
    const clientWithEmailAndToken = await Client.findOne({ email: req.params.email, resetPasswordToken: req.params.token, resetPasswordExpires: { $gt: Date.now() } });

    if (!clientWithEmailAndToken) return res.status(404).send("User with token not found or password link has expired.");

    const newSaltedAndHashedPassword = await bcrypt.hash(validClientDetails.value.password, 10);

    clientWithEmailAndToken.password = newSaltedAndHashedPassword;
    clientWithEmailAndToken.resetPasswordToken = null;
    clientWithEmailAndToken.resetPasswordExpires = null;

    await clientWithEmailAndToken.save();

    return res.status(200).send("Password successfully updated! You can now login with your new password");

});

module.exports = router;