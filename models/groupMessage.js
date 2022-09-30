const mongoose = require("mongoose");

const GroupMessage = mongoose.model('group-message',{
    name:{
type:String,
required:true
    },
    content:{
        type:String,
        required:true
    },
    user:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"room-participant"
    },
    room:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"room-participant"
    },
    isAuthor:{
        type:Boolean,
        default:false
    },
    file:{
        type:String,
            },
            file_id:{
                type:String,
            },
})

module.exports = GroupMessage;