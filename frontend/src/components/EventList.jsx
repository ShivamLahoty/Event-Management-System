import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/events');
      
      // Make sure response.data is an array
      if (Array.isArray(response.data)) {
        setEvents(response.data);
      } else {
        setEvents([]);
        console.warn('API response is not an array:', response.data);
      }
      
      setError(null);
    } catch (error) {
      console.error('Error fetching events:', error);
      setError('Failed to load events. Make sure backend is running.');
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    const now = new Date();
    
    // Add safety check
    if (!Array.isArray(events)) {
      return [];
    }
    
    if (filter === 'upcoming') {
      return events.filter(event => new Date(event.event_date) > now);
    } else if (filter === 'past') {
      return events.filter(event => new Date(event.event_date) <= now);
    }
    return events;
  };

  const filteredEvents = filterEvents();

  if (loading) {
    return <div className="loading">Loading events...</div>;
  }

  if (error) {
    return (
      <div className="event-list-container">
        <div className="auth-error" style={{ marginTop: '2rem' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="event-list-container">
      <h1>Campus Events</h1>
      
      <div className="event-filters">
        <button 
          onClick={() => setFilter('all')} 
          className={filter === 'all' ? 'filter-button active' : 'filter-button'}
        >
          All Events
        </button>
        <button 
          onClick={() => setFilter('upcoming')} 
          className={filter === 'upcoming' ? 'filter-button active' : 'filter-button'}
        >
          Upcoming
        </button>
        <button 
          onClick={() => setFilter('past')} 
          className={filter === 'past' ? 'filter-button active' : 'filter-button'}
        >
          Past Events
        </button>
      </div>

      <div className="event-grid">
        {filteredEvents && filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div key={event.id} className="event-card">
              <h3>{event.title}</h3>
              <p className="event-description">
                {event.description.length > 100 
                  ? event.description.substring(0, 100) + '...' 
                  : event.description}
              </p>
              <p><strong>Date:</strong> {new Date(event.event_date).toLocaleString()}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Max Participants:</strong> {event.max_participants}</p>
              <Link to={`/events/${event.id}`}>
                <button className="event-detail-button">View Details</button>
              </Link>
            </div>
          ))
        ) : (
          <p className="no-events">No events found</p>
        )}
      </div>
    </div>
  );
};

export default EventList;
