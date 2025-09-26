// Utility for State Pattern (snooze/read/unread)
class AlertState {
  constructor() {
    this.state = 'unread';
  }
  setState(newState) {
    this.state = newState;
  }
  isRead() {
    return this.state === 'read';
  }
  isSnoozed() {
    return this.state === 'snoozed';
  }
}

module.exports = AlertState;
