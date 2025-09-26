const express = require('express');
const router = express.Router();
const { createAlert, updateAlert, listAlerts } = require('../controllers/alertController');

router.post('/', createAlert);
router.put('/:id', updateAlert);
router.get('/', listAlerts);

module.exports = router;
