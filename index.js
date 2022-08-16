require("dotenv").config();

const express = require("express");
const config = require("./config/config");

const app = express();
const PORT = process.env.PORT || 7000;

app.use(config.use_morgan);
app.use(config.use_cors);
require("./config/db")();
require("./config/routes")(app);

app.listen(PORT, () => {
    console.log("Server running on port "+ PORT);
})
