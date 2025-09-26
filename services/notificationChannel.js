// Strategy Pattern for notification channels
class NotificationChannelStrategy {
  send(alert, user) {
    throw new Error('send() must be implemented');
  }
}

class InAppChannel extends NotificationChannelStrategy {
  send(alert, user) {
    // For MVP, just log delivery
    console.log(`In-App: Alert '${alert.title}' sent to ${user.name}`);
  }
}

// Future: EmailChannel, SMSChannel

module.exports = { NotificationChannelStrategy, InAppChannel };
