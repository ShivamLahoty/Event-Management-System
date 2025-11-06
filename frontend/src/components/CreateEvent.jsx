import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const CreateEvent = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
    max_participants: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Validate form
    if (!formData.title || !formData.description || !formData.event_date || !formData.location || !formData.max_participants) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        '/api/events',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      setSuccess('✅ Event created successfully!');
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        event_date: '',
        location: '',
        max_participants: ''
      });

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    } catch (err) {
      console.error('Error:', err);
      setError(err.response?.data?.message || 'Failed to create event. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Create New Event</h2>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="message-box">{success}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-input"
          />

          <textarea
            name="description"
            placeholder="Event Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="form-textarea"
          />

          <input
            type="datetime-local"
            name="event_date"
            value={formData.event_date}
            onChange={handleChange}
            required
            className="form-input"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
            className="form-input"
          />

          <input
            type="number"
            name="max_participants"
            placeholder="Maximum Participants"
            value={formData.max_participants}
            onChange={handleChange}
            required
            className="form-input"
          />

          <button 
            type="submit" 
            className="form-submit-button"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Event'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
