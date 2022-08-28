const mongoose = require('mongoose')

const RoomParticipant = mongoose.model('room-participant',{
    room:{
        required:true,
        type:mongoose.Types.ObjectId,
        ref:"meeting"
    },
    user:{
        required:true,
        type:mongoose.Types.ObjectId,
        ref:"user"
    }
})

module.exports = RoomParticipant;