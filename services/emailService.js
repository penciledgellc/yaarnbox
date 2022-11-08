const nodemailer = require("nodemailer");
const mg = require("nodemailer-mailgun-transport");
const handlebars = require("handlebars");
const fs = require("fs");
const path = require("path");

module.exports = function (email, content) {
  console.log("content-->",content) 
function returnContent(){
    switch(content.template){
        case "verifyAccount":
          const url= `${process.env.PROD_FRONTEND_URL}/verify-account/${content.verificationCode}`
          const redirectUrl=!content.meetId?url:`${url}?meetId=${content.meetId}`;
            return {
                name:content.name,
                redirectUrl,
                code:content.verificationCode,
                subject:content.subject
            }
        case "addParticipantMeeting":
          return {
            participant_name:content.participant_name,
            redirectUrl:`${process.env.PROD_FRONTEND_URL}/login?meetId=${content.roomId}`,
            roomId:content.roomId,
            title:content.title,
            moderator:content.moderator,
            subject:content.subject
          }
        case "inviteParticipant":
          return {
            participant_name:content.participant_name,
            inviteUrl:`${process.env.PROD_FRONTEND_URL}/user-dashboard/join/${content.projectId}`,
            title:content.title,
            moderator:content.moderator,
            subject:content.subject,
            count: content.count,
          }
        case "forgotPassword":
          return {
            name:content.name,
            redirectUrl:`${process.env.PROD_FRONTEND_URL}/forgot-password?token=${content.code}&&user=${email}_${content.user}`
          }
        case "bookDemo":
          return {
            first_name:content.first_name,
            last_name:content.last_name,
            email:content.email,
            company:content.company,
            phone:content.phone,
            message:content.message,
          }
    }
}

  console.log(content);
  const emailTemplateSource = fs.readFileSync(
    path.join(__dirname, `../views/templates/${content.template}.hbs`),
    "utf8"
  );


  const mailgunAuth = {
    auth: {
      api_key: process.env.MAILGUN_API_KEY,
      domain: process.env.MAILGUN_DOMAIN,
    },
  };

  const smtpTransport = nodemailer.createTransport(mg(mailgunAuth));

  const template = handlebars.compile(emailTemplateSource);

  const htmlToSend = template({
      year: new Date().getFullYear(),
      content:returnContent(),
      logo:"https://netgro.co/img/yaarnbox-logo.png"
    });

  const mailOptions = {
    from: `Yaarnbox Max <dev@penciledge.net>`,
    to: email,
    subject: content.subject,
    html: htmlToSend,
  };

  smtpTransport.sendMail(mailOptions, function (error, response) {
    if (error) {
      console.log(error);
    } else {
      console.log(`Successfully sent email to ${mailOptions.to}.`);
    }
  });
}
