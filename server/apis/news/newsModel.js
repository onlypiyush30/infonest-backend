const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema({
  autoId: { type: Number, default: 0 },
  title: { type: String, default: "" },
  images: [{ type: String, default: "" }],
  // video: [{ type: String, default: "" }],
  description: { type: String, default: "" },
  categorizedId: { type:mongoose.Schema.Types.ObjectId,default:null,ref:'category' },
  createdAt: { type: Date, default: Date.now() },
  status: { type: Boolean, default: true },
});

module.exports = mongoose.model("news", newsSchema);
