const db = require('../config/db');

const getAllEvents = (req, res) => {
  db.query('SELECT * FROM events', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const getEventById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM events WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(results[0]);
  });
};

const createEvent = (req, res) => {
  const { title, description, event_date, location, max_participants } = req.body;
  
  console.log('📝 Creating event:', { title, description, event_date, location, max_participants });

  db.query(
    'INSERT INTO events (title, description, event_date, location, max_participants) VALUES (?, ?, ?, ?, ?)',
    [title, description, event_date, location, max_participants],
    (err, result) => {
      if (err) {
        console.error('❌ Database error:', err.message);
        return res.status(500).json({ error: err.message });
      }
      console.log('✅ Event created with ID:', result.insertId);
      res.status(201).json({ 
        message: 'Event created successfully',
        id: result.insertId 
      });
    }
  );
};

const deleteEvent = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM events WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Event deleted successfully' });
  });
};

module.exports = { getAllEvents, getEventById, createEvent, deleteEvent };
