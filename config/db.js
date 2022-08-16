const { default: mongoose } = require("mongoose");

module.exports = () => {
    mongoose.connect(process.env.MONGO_DB_URI).then(() => {
        console.log("Connected to db");
    }).catch(err => {
        console.log("An error occurred while trying to connect to DB.");
        console.log(err);
    })
}