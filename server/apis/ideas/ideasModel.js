const mongoose = require("mongoose");

const newsIdeaSchema = new mongoose.Schema({
  autoId: { type: Number, default: 0 },
  title: { type: String, default: '' },
  image: { type: String, default: '' },
  video: { type: String, default: '' },
  description: { type: String, default: '' },
  viewerId:{type:mongoose.Schema.Types.ObjectId,default:null,ref:'viewer' },
  createdAt: { type: Date, default: Date.now() },
  status: { type: Boolean, default: true },
});

module.exports = mongoose.model("newsIdea", newsIdeaSchema);
