import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import TutorList from './pages/TutorList';
import Booking from './pages/Booking';
import AdminLogin from './pages/AdminLogin';
import UserProfile from './pages/UserProfile';
import ManageSessions from './pages/ManageSessions';
import CreateSession from './pages/CreateSession';
import BookSession from './pages/BookSession'; // ✅ Newly added
import MySessions from './pages/MySessions'; // ✅ Newly added
import AdminProfile from './pages/AdminProfile'; // ✅ Newly added
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/tutors" element={<TutorList />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/admin-login" element={<AdminLogin />} /> {/* Corrected path */}
          <Route path="/user-profile" element={<UserProfile />} />
          <Route path="/manage-sessions" element={<ManageSessions />} />
          <Route path="/create-session" element={<CreateSession />} />
          <Route path="/book-session" element={<BookSession />} /> {/* ✅ Newly added route */}
          <Route path="/my-sessions" element={<MySessions />} /> {/* ✅ Newly added route */}
          <Route path="/admin-profile" element={<AdminProfile />} /> {/* ✅ Newly added route */}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
