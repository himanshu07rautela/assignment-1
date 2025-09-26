const express = require('express');
const router = express.Router();
const { fetchAlerts, markReadUnread, snoozeAlert } = require('../controllers/userController');

router.get('/', fetchAlerts);
router.post('/read-unread', markReadUnread);
router.post('/snooze', snoozeAlert);

module.exports = router;
