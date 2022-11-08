const mongoose = require('mongoose')

const RoomParticipant = new mongoose.model('room-participant',{
    room:{
        required:true,
        type:mongoose.Types.ObjectId,
        ref:"room"
    },
    user:{
        required:true,
        type:mongoose.Types.ObjectId,
        ref:"user"
    },
    isRoomHost:{
        type:Boolean,
        default:false
    },
    socketId:{
        type:String,
        required:false
    },
    connected:{
        type:Boolean,
        default:false
    },
    image:{
        type:String,
    },
    joinedDates:{
        type:Array,
        default:[]
    },
    leavedDates:{
        type:Array,
        default:[]
    }
})

module.exports = RoomParticipant;