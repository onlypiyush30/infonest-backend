const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
   
    autoId:{ type: Number, default:0},
    viewerId: { type:mongoose.Schema.Types.ObjectId,default:null, ref:"viewer" },
    newsId:{type:mongoose.Schema.Types.ObjectId,default:null ,ref:'news' },
    comments:{ type: String, default:""},
    createdAt:{ type: Date, default:Date.now()},
    status:{ type:Boolean, default:true}
})
module.exports = mongoose.model('comments', commentSchema)
