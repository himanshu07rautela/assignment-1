const Alert = require('../models/Alert');
const UserAlertPreference = require('../models/UserAlertPreference');

const getAnalytics = async (req, res) => {
  try {
    const totalAlerts = await Alert.countDocuments();
    const delivered = await UserAlertPreference.countDocuments();
    const read = await UserAlertPreference.countDocuments({ state: 'read' });
    const snoozed = await UserAlertPreference.countDocuments({ state: 'snoozed' });
    const alerts = await Alert.find();
    const severityBreakdown = alerts.reduce((acc, a) => {
      acc[a.severity] = (acc[a.severity] || 0) + 1;
      return acc;
    }, {});
    res.json({
      totalAlerts,
      delivered,
      read,
      snoozed,
      severityBreakdown
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAnalytics };
