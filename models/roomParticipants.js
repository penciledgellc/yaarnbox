const mongoose = require('mongoose')

const RoomParticipant = mongoose.model('room-participant',{
    roomId:{
        required:true,
        type:mongoose.Types.ObjectId,
        ref:"meeting"
    },
    userId:{
        required:true,
        type:mongoose.Types.ObjectId,
        ref:"user"
    },
    isRoomHost:{
        type:Boolean,
        default:false
    },
    socketId:{
        required:true
    },
    connected:{
        type:Boolean,
        default:false
    }
})

module.exports = RoomParticipant;