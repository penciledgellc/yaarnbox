const express = require("express");
const error = require("../middlewares/error");
 const individual = require("../routes/individuals");
 const business = require("../routes/businesses");
 const store = require("../routes/stores");
 const wallet = require("../routes/wallets");
 const users = require("../routes/users");
 const bodyParser = require("body-parser");
// const admin = require("../routes/admins");


module.exports = function (app) {
     app.use(express.urlencoded({ extended: true, limit: "10mb" }));
    app.use(express.json({ limit: "10mb" }));
    app.use("/api/individual", individual);
    app.use("/api/business", business);
    app.use("/api/store",store)
    
    app.use("/api/users/wallet", wallet);
    app.use("/api/users",users)
    // app.use("/api/v1/admin", admin)
    app.use(error);
}