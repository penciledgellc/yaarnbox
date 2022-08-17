const express = require("express");
const client = require("../routes/client");

module.exports = (app) => {
    app.use(express.urlencoded({ extended: true, limit: "10mb" }));
    
    app.use("/api/client", client);
}