const {model, Types} = require('mongoose');

module.exports = model('redeem-history',{
    user:{
        type:Types.ObjectId,
        required:true,
        ref:"participant"
    },
    amount:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        required:true
    },
    phone:{
        type:String,
    },
    network:{
        type:String,
    }
})