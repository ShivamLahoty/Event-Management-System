const express = require('express');
const router = express.Router();
const { registerForEvent, getMyRegistrations } = require('../controllers/eventRegistrationController');
const authMiddleware = require('../middleware/authMiddleware');

// Register for event
router.post('/', authMiddleware, registerForEvent);

// Get my registrations
router.get('/my-registrations', authMiddleware, getMyRegistrations);

module.exports = router;
