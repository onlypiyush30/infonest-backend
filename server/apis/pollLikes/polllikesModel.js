const mongoose = require('mongoose')
const polllikesSchema = new mongoose.Schema({
    autoId:{type:Number, default:0},
    viewerId:{type:mongoose.Schema.Types.ObjectId, default:null, ref:"viewer" },
    pollId:{type:mongoose.Schema.Types.ObjectId, default:null, ref:"polls" },
    optionId:{type:mongoose.Schema.Types.ObjectId, default:null, ref:"polloption" },
    createdAt:{type:Date, default:Date.now},
   
})
module.exports = mongoose.model('polllikes', polllikesSchema)
