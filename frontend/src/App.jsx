import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import EventList from './components/EventList';
import EventDetails from './components/EventDetails';
import AdminDashboard from './components/AdminDashboard';
import CreateEvent from './components/CreateEvent';
import UserDashboard from './components/UserDashboard';
import './App.css';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user } = useContext(AuthContext);
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
};

const VerifyRegistration = () => {
  const [message, setMessage] = useState('Verifying...');
  
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    
    if (token) {
      axios.get(`/api/registrations/verify?token=${token}`)
        .then(response => {
          setMessage(response.data.message);
        })
        .catch(error => {
          setMessage(error.response?.data?.message || 'Verification failed');
        });
    } else {
      setMessage('Invalid verification link');
    }
  }, []);
  
  return (
    <div className="verification-container">
      <h2>{message}</h2>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/events" element={<EventList />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <UserDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <PrivateRoute adminOnly={true}>
                <AdminDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/admin/create-event" 
            element={
              <PrivateRoute adminOnly={true}>
                <CreateEvent />
              </PrivateRoute>
            } 
          />
          <Route path="/verify-registration" element={<VerifyRegistration />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
