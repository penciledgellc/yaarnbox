module.exports = (app) => {
    app.use("/api/", (req, res) => res.send("working"));
}