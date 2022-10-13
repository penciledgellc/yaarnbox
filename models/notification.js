const mongoose = require('mongoose')

const Notification = mongoose.model('notification', new mongoose.Schema({
    content:{
        type:String,
        required:true,
    },
    read:{
        type:Boolean,
        default:false
    },
    owner:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"user"
    },
    type:{
          type:String,
          required:true,
          enum:["research-join", "survey-submit", "research-invite", "research-update"],
        }
},
{timestamps:true}
))

module.exports = Notification;