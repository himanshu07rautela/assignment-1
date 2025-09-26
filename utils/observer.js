// Utility for Observer Pattern (user subscriptions)
class AlertObserver {
  constructor() {
    this.subscribers = [];
  }
  subscribe(fn) {
    this.subscribers.push(fn);
  }
  notify(alert) {
    this.subscribers.forEach(fn => fn(alert));
  }
}

module.exports = AlertObserver;
