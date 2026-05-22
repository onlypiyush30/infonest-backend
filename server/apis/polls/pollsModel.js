const mongoose = require("mongoose");
const pollsSchema = new mongoose.Schema({
  autoId:{type:Number, default:0},
  title:{type:String, default:''},
  photo:{type:String, default:''},
  totalOptions:{type:Number, default:0},
  pollStatus:{type:String, default:'Unpublish'},
  createdAt:{type:Date, default:Date.now},
  status:{type:Boolean, default:true},
 
})
module.exports = mongoose.model('polls', pollsSchema)
