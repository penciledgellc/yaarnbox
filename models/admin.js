const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:5
    },
    email:{
        type: String,
        required: true,
        minlength: 5,
    },
    password:{
        type: String,
    required: true,
    minlength: 5,
    },
    image:{
        type:String,
    },
    image_id:{
        type:String,
    },
    pointRate:{
        type:Number,
    }
},{timestamps:true})


//creating user model based on already defined user schema
module.exports = mongoose.model("admin", adminSchema);
