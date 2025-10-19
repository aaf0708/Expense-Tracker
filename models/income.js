const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  period: { type: String, required: true }, // e.g., Monthly, Weekly
  description: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('income', incomeSchema);
