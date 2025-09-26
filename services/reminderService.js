const { InAppChannel } = require('./notificationChannel');
const { users } = require('../data/seed');
const NotificationDelivery = require('../models/NotificationDelivery');
const { alerts } = require('../controllers/alertController');
let deliveries = [];

// Simulate reminder delivery every 2 hours (for demo, call manually)
function triggerReminders() {
  const now = new Date();
  alerts.forEach(alert => {
    if (!alert.active) return;
    users.forEach(user => {
      // For MVP, deliver to all users
      const channel = new InAppChannel();
      channel.send(alert, user);
      deliveries.push(new NotificationDelivery({
        alertId: alert.id,
        userId: user.id,
        deliveredAt: now
      }));
    });
  });
}

module.exports = { triggerReminders, deliveries };
