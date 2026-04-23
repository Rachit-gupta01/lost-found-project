const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true
  },
  description: String,
  type: {
    type: String,
    enum: ["Lost", "Found"],
    required: true
  },
  location: String,
  date: Date,
  contactInfo: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);