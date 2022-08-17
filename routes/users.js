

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