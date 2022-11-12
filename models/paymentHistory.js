const {model, Types} = require('mongoose');

module.exports = model('payment-history',{
    client:{
        type:Types.ObjectId,
        required:true,
        ref:"client"
    },
    amount:{
        type:String,
        required:true,
    },
    plan:{
        type:String,
        enum:[
        "basic",
        "premium",
        "enterprise"],
    },
    date:{
        type:Date,
        required:true
    },
})