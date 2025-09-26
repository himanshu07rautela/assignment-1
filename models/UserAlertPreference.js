
const mongoose = require('mongoose');

const UserAlertPreferenceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  alertId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert', required: true },
  state: { type: String, enum: ['unread', 'read', 'snoozed'], default: 'unread' },
  snoozedUntil: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model('UserAlertPreference', UserAlertPreferenceSchema);
