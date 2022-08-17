const jwt = require("jsonwebtoken");
const { Client } = require("../models/client");

exports.clientAuth = async (req, res, next) => {
    const token = req.header("auth-token");

    if (!token) return res.status(401).send("Access denied. No token provided");

    try {
        
        const decoded = jwt.verify(token, `${process.env.private_key}_${process.env.client_key}`);
        req.user = await Client.findById(decoded.id).select("-password");
        next();

    } catch (error) {
        
        return res.status(401).send("Invalid token provided or token has expired");
    }
}