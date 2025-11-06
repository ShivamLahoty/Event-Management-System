const db = require('../config/db');
const { sendEventRegistrationEmail } = require('../utils/emailService');

const registerForEvent = (req, res) => {
  const { event_id } = req.body;
  const user_id = req.user?.id;

  console.log('🔐 User ID:', user_id, 'Event ID:', event_id);

  if (!user_id || !event_id) {
    return res.status(400).json({ message: 'Missing user or event id' });
  }

  // Check if already registered
  db.query(
    'SELECT * FROM registrations WHERE event_id = ? AND user_id = ?',
    [event_id, user_id],
    (err, results) => {
      if (err) {
        console.error('❌ Check registration error:', err.message);
        return res.status(500).json({ error: err.message });
      }

      if (results.length > 0) {
        return res.status(400).json({ message: 'Already registered for this event' });
      }

      // Get user details
      db.query('SELECT name, email FROM users WHERE id = ?', [user_id], (err, userResults) => {
        if (err) {
          console.error('❌ Get user error:', err.message);
          return res.status(500).json({ error: err.message });
        }
        const user = userResults[0];

        // Get event details
        db.query('SELECT title, description, event_date, location FROM events WHERE id = ?', [event_id], (err, eventResults) => {
          if (err) {
            console.error('❌ Get event error:', err.message);
            return res.status(500).json({ error: err.message });
          }
          const event = eventResults[0];

          // Register user
          db.query(
            'INSERT INTO registrations (event_id, user_id) VALUES (?, ?)',
            [event_id, user_id],
            async (err, result) => {
              if (err) {
                console.error('❌ Insert registration error:', err.message);
                return res.status(500).json({ error: err.message });
              }

              console.log('✅ Registration created with ID:', result.insertId);

              // Send confirmation email
              try {
                await sendEventRegistrationEmail(user.email, user.name, event);
                console.log('📧 Email sent successfully');
              } catch (emailError) {
                console.error('⚠️  Email failed (but registration OK):', emailError.message);
              }

              res.status(201).json({ 
                message: 'Successfully registered for the event!' 
              });
            }
          );
        });
      });
    }
  );
};

const getMyRegistrations = (req, res) => {
  const user_id = req.user?.id;

  console.log('📋 Fetching registrations for user:', user_id);

  if (!user_id) {
    return res.status(400).json({ message: 'User not authenticated' });
  }

  // REMOVED created_at - use simple query
  db.query(
    `SELECT e.id, e.title, e.description, e.event_date, e.location, e.max_participants, r.id as registration_id
     FROM registrations r 
     JOIN events e ON r.event_id = e.id 
     WHERE r.user_id = ?`,
    [user_id],
    (err, results) => {
      if (err) {
        console.error('❌ Query error:', err.message);
        return res.status(500).json({ error: err.message });
      }

      console.log('✅ Found', results.length, 'registrations');
      res.json(results);
    }
  );
};

module.exports = { registerForEvent, getMyRegistrations };
