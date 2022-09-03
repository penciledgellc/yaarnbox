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
      userId:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"room-participant"
      },
      socketId:{
        required:true
      }
    },
    receiver:{
        userId:{
          type:mongoose.Types.ObjectId,
          required:true,
          ref:"room-participant"
        },
        socketId:{
          required:true
        }
      },
})

module.exports = DirectMessage;