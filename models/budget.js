// models/budgetModel.js
const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  category: { type: String, required: true },
  goalAmount: { type: Number, required: true },
  period: { type: String, enum: ["Weekly", "Monthly", "Yearly"], default: "Monthly" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Budget", budgetSchema);
