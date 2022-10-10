const cron = require("node-cron")
const moment = require("moment")
const Users = require("../models/user")

module.exports = function() {
    cron.schedule('* * * * *', async function(){
        console.log("subscription job running")
        let today_date = moment(new Date()).format('YYYY-MM-DD hh:mm')
        const users = await Users.find({accountConfigured:true,accountType:"client",
        accountVerified:true,isPaid:true})

        for (let index = 0; index < users.length; index++) {
            const user = users[index];

            let userDueDate = moment(user.nextPaymentAt).format('YYYY-MM-DD hh:mm')

            if(today_date===userDueDate){
                user.isPaid = false;
                user.paidAt=null;
                await user.save()
            }
            
        }
    })
}