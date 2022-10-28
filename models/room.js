const { boolean } = require('joi');
const mongoose = require('mongoose');

const Room = mongoose.model("room",{
    owner:{
        type:mongoose.Types.ObjectId,
        ref:"user",
        required:true
    },
    title:{
        type:String,
        required:true,
        minLength:3
    },
    dateCreated:{
        type:Date,
        required:true
    },
    project:{
        type:mongoose.Types.ObjectId,
        ref:"project",
        required:true 
    },
    inSession:{
        type:Boolean,
        default:false
    },
    done:{
        type:Boolean,
        default:false
    }
})

module.exports = Room;