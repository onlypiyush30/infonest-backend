const mongoose = require('mongoose')

const polloptionSchema = new mongoose.Schema({
    pollCount:{type:Number, default:0},
    pollId:{type:mongoose.Schema.Types.ObjectId, default:null, ref:"polls" },
    option:{type:String, default:''},
    percentage:{type:Number, default:0},
    createdAt:{type:Date, default:Date.now},
    status:{type:Boolean, default:true},
   
})
module.exports = mongoose.model('polloption', polloptionSchema)
