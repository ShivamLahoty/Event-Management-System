import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const response = await axios.get(`/api/events/${id}`);
      setEvent(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load event details');
      setLoading(false);
    }
  };

  const registerForEvent = async () => {
    if (!user) {
      alert('Please login first');
      return;
    }

    try {
      setError('');
      setSuccessMessage('');
      
      await axios.post(
        '/api/registrations',
        { event_id: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccessMessage('✅ Successfully registered for this event! Check your email for confirmation.');
      setRegistered(true);

      // Don't redirect - stay on page
    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Failed to register for event');
    }
  };

  if (loading) return <div className="loading">Loading event...</div>;
  if (!event) return <div className="no-data">Event not found</div>;

  return (
    <div className="event-details-container">
      <div className="event-details-card">
        <h1>{event.title}</h1>

        {error && <div className="auth-error">{error}</div>}
        {successMessage && <div className="message-box">{successMessage}</div>}

        <div className="event-details-list">
          <div className="event-detail-row">
            <strong>Description:</strong>
            <span>{event.description}</span>
          </div>
          <div className="event-detail-row">
            <strong>Date & Time:</strong>
            <span>{new Date(event.event_date).toLocaleString()}</span>
          </div>
          <div className="event-detail-row">
            <strong>Location:</strong>
            <span>{event.location}</span>
          </div>
          <div className="event-detail-row">
            <strong>Max Participants:</strong>
            <span>{event.max_participants}</span>
          </div>
        </div>

        {!registered ? (
          <button 
            onClick={registerForEvent}
            className="register-button"
          >
            Register for Event
          </button>
        ) : (
          <div className="message-box" style={{ marginTop: '15px', textAlign: 'center' }}>
            ✅ You are registered for this event
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetails;
