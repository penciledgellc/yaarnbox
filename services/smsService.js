const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require('twilio')(accountSid, authToken);

module.exports = function sendMessages (message, numbers) {
    if (!Array.isArray(numbers)) return console.log("ERR: 'numbers' should be an array");
    
    numbers.forEach(number => {
        client.messages.create({
            body: message,
            from: process.env.TWILIO_NUMBER,
            to: mumber
        })    
    });
}
