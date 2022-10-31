const mongoose = require('mongoose')

const DirectMessage = mongoose.model('direct-message',{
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
    sender:{
        type:mongoose.Types.ObjectId,
        required:true,
        ref:"user"
    },
    receiver:{
          type:mongoose.Types.ObjectId,
          required:true,
          ref:"user"
        }
})

module.exports = DirectMessage;