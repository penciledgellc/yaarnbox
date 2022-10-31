const mongoose = require('mongoose')

const DirectMessage = mongoose.model('direct-message',{
    name:{
        type:String,
        required:true,
    },
    room:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"room"
    },
    content:{
        type:String,
        required:true,
    },
    file:{
type:String,
    },
    file_id:{
        type:String,
    },
    isAuthor:{
type:Boolean,
default:false
    },
    sender:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"room-participant"
    },
    receiver:{
          type:mongoose.Types.ObjectId,
          required:true,
          ref:"room-participant"
        }
})

module.exports = DirectMessage;