const UserAlertPreference = require('../models/UserAlertPreference');
const Alert = require('../models/Alert');

// Fetch alerts for user
const fetchAlerts = async (req, res) => {
  try {
    const { userId } = req.query;
    // Find active alerts
    const activeAlerts = await Alert.find({ active: true });
    // Find user preferences
    const prefs = await UserAlertPreference.find({ userId });
    res.json({ alerts: activeAlerts, preferences: prefs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark alert as read/unread
const markReadUnread = async (req, res) => {
  try {
    const { userId, alertId, state } = req.body;
    let pref = await UserAlertPreference.findOne({ userId, alertId });
    if (!pref) {
      pref = new UserAlertPreference({ userId, alertId, state });
    } else {
      pref.state = state;
    }
    await pref.save();
    res.json(pref);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Snooze alert for user
const snoozeAlert = async (req, res) => {
  try {
    const { userId, alertId } = req.body;
    let pref = await UserAlertPreference.findOne({ userId, alertId });
    const snoozeUntil = new Date();
    snoozeUntil.setHours(24, 0, 0, 0); // snooze until next day
    if (!pref) {
      pref = new UserAlertPreference({ userId, alertId, state: 'snoozed', snoozedUntil });
    } else {
      pref.state = 'snoozed';
      pref.snoozedUntil = snoozeUntil;
    }
    await pref.save();
    res.json(pref);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { fetchAlerts, markReadUnread, snoozeAlert };
