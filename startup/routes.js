const express = require("express");
const error = require("../middlewares/error");
  const clients = require("../routes/clients");
  const participants = require("../routes/participants");
  const admins = require("../routes/admins");
  const users = require("../routes/users");


module.exports = function (app,server) {
     app.use(express.urlencoded({ extended: true, limit: "10mb" }));
    app.use(express.json({ limit: "10mb" }));
    app.use("/api/users/clients", clients);
    app.use("/api/users/participants", participants);
    app.use("/api/users/admin", admins);
    app.use("/api/users",users)
    // app.use("/api/v1/admin", admin)
    app.use(error);
}