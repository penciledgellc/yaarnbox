const mongoose = require('mongoose')

const DirectMessage = mongoose.model('direct-message',{
    name:{
        type:String,
        required:true,
    },
    roomId:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"room"
    },
    messageContent:{
        type:String,
        required:true,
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