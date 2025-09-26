
const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  severity: { type: String, enum: ['Info', 'Warning', 'Critical'], required: true },
  deliveryType: { type: String, enum: ['InApp', 'Email', 'SMS'], default: 'InApp' },
  reminderFrequency: { type: Number, default: 2 },
  start: { type: Date, required: true },
  expiry: { type: Date, required: true },
  visibility: { type: [String], required: true }, // org/team/user ids
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Alert', AlertSchema);
