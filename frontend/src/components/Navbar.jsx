import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">Event Management</Link>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/events" className="navbar-link">Events</Link>
              {user.role === 'admin' ? (
                <Link to="/admin" className="navbar-link">Admin Dashboard</Link>
              ) : (
                <Link to="/dashboard" className="navbar-link">My Dashboard</Link>
              )}
              <button onClick={handleLogout} className="navbar-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">Login</Link>
              <Link to="/register" className="navbar-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
