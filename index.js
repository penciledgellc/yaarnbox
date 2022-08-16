const express = require("express"),
  app = express();
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");


dotenv.config({ path: "./config.env" });

app.use(express.static(path.join(__dirname, 'public')));
//  console.log(path.join(__dirname,'public/uploads'))

require("./startup/cors")(app);
require("./startup/logging")();
require("./startup/routes")(app);
require("./startup/config")();
require("./startup/db")();
require("./startup/prod")(app);


const port = process.env.PORT || 6777;
const server = app.listen(port, () =>
  console.log(`info: Listening on port ${port} ...`)
);
module.exports = server;
