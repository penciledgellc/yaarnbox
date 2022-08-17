const crypto = require("crypto");
const jwt = require("jsonwebtoken");

exports.generateVerificationToken = (email, id, userKey) => {
    const token = jwt.sign(
        { id, email }, 
        `${process.env.private_key}_${userKey}`,
        { expiresIn: "24h" },
    );
    return token;
};

exports.generateAuthToken = function (email, id, userKey) {
    const token = jwt.sign(
        { id, email },
        `${process.env.private_key}_${userKey}`,
        { expiresIn: "24h" },
    );
    return token;
}

exports.generatePasswordResetToken = () => {
    return {
        token: crypto.randomBytes(20).toString('hex'),
        expires: Date.now() + 3600000 //expires in an hour
    }
}