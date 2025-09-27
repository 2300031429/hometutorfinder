import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));

  // Role-based checks
  const isLoggedIn = user !== null;
  const isAdmin = isLoggedIn && user.role === 'admin';
  const isTutor = isLoggedIn && user.role === 'tutor';
  const isUser = isLoggedIn && user.role === 'user';

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setUser(storedUser);
  }, []);

  return (
    <nav className="navbar">
      <h2>HomeTutor</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* User Role */}
        {isUser && (
          <>
            <Link to="/user-profile">My Profile</Link>
            <Link to="/book-session">Book a Session</Link>
            <Link to="/my-sessions">My Sessions</Link>
            <Link to="#" onClick={logout}>Logout</Link>
          </>
        )}

        {/* Tutor Role */}
        {isTutor && (
          <>
            <Link to="/user-profile">My Profile</Link>
            <Link to="/manage-sessions">Manage Sessions</Link>
            <Link to="/create-session">Create Session</Link>
          
          <Link to="#" onClick={logout}>Logout</Link>
          </>
        )}

        {/* Admin Role */}
        {isAdmin && (
          <>
            <Link to="/admin-profile">Admin Dashboard</Link>
            <Link to="/manage-sessions">Manage Sessions</Link>
            <Link to="#" onClick={logout}>Logout</Link>
          </>
        )}

        {/* Not Logged In */}
        {!isLoggedIn && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/admin-login">Admin Login</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
