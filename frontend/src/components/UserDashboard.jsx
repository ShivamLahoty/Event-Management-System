import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchMyRegistrations();
  }, [user, token, navigate]);

  const fetchMyRegistrations = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        '/api/registrations/my-registrations',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('📋 My registrations:', response.data);
      setRegistrations(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching registrations:', err);
      setError('Failed to load your registrations');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading your events...</div>;

  return (
    <div className="dashboard-container">
      <h1>My Events</h1>

      {error && <div className="auth-error">{error}</div>}

      {registrations.length === 0 ? (
        <div className="no-data">
          📋 You haven't registered for any events yet.
          <br />
          <a href="/events" style={{ color: '#3498db', textDecoration: 'underline' }}>
            Browse events
          </a>
        </div>
      ) : (
        <div className="dashboard-grid">
          {registrations.map(event => (
            <div key={event.registration_id} className="registration-card">
              <h3>{event.title}</h3>
              <p><strong>Description:</strong> {event.description}</p>
              <p><strong>Date & Time:</strong> {new Date(event.event_date).toLocaleString()}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Max Participants:</strong> {event.max_participants}</p>
              <div className="status-verified">✅ Registered</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
