const mongoose = require("mongoose");


module.exports = function () {
  const dbUrl = process.env.MONGO_URL;
  let logs;
  mongoose
    .connect(dbUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      logs = `Connected to DB...`;
      console.log(`info: ${logs}`);
    })
    .catch((err) => {
      logs = `Couldn't connect to DB`;
      console.log(`info: ${logs}`);
      console.log(err)
    });
};