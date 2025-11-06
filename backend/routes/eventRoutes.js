const express = require('express');
const router = express.Router();
const { getAllEvents, getEventById, createEvent, deleteEvent } = require('../controllers/eventController');
const authMiddleware = require('../middleware/authMiddleware');

// Get all events
router.get('/', getAllEvents);

// Get event by ID
router.get('/:id', getEventById);

// Create event (admin only)
router.post('/', authMiddleware, createEvent);

// Delete event (admin only)
router.delete('/:id', authMiddleware, deleteEvent);

module.exports = router;
