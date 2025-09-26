
const mongoose = require('mongoose');

const NotificationDeliverySchema = new mongoose.Schema({
  alertId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  deliveredAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('NotificationDelivery', NotificationDeliverySchema);
