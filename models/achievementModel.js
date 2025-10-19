const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
  type: { type: String, required: true }, // Expense / Income / Budget / Streak
  title: { type: String, required: true },
  description: { type: String },
  target: { type: Number, default: 0 }, // e.g., 5000 for budget
  progress: { type: Number, default: 0 }, // current progress
  completed: { type: Boolean, default: false },
  dateUnlocked: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model("Achievement", achievementSchema);
