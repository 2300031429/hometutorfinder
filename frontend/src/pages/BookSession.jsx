import React, { useState, useEffect } from 'react';
import './BookSession.css';
import userApi from '../api';

const BookSession = () => {
  const [sessions, setSessions] = useState([]); // Sessions fetched from the backend
  const [successMessage, setSuccessMessage] = useState('');
  const [bookedSessionIds, setBookedSessionIds] = useState([]); // Booked session IDs fetched from the backend
  const [selectedSession, setSelectedSession] = useState(null);
  const [usernameInput, setUsernameInput] = useState('');
  const [showConfirmBox, setShowConfirmBox] = useState(false);

  // Fetch all sessions from the backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const sessionsResponse = await userApi.getAllSessions();
        console.log('Fetched Sessions:', sessionsResponse.data); // Log the response
        setSessions(sessionsResponse.data); // Update the state with fetched sessions
      } catch (error) {
        console.error('Error fetching sessions:', error);
        alert('Failed to fetch sessions. Please try again later.');
      }
    };

    fetchData();
  }, []);

  // Fetch booked session IDs for the current user from the backend
  useEffect(() => {
    const fetchBookedSessions = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
          const response = await userApi.getBookedSessionIds(user.id);
          console.log('Fetched Booked Session IDs:', response.data); // Log the response
          setBookedSessionIds(response.data); // Ensure this is an array
        }
      } catch (error) {
        console.error('Error fetching booked session IDs:', error);
        alert('Failed to fetch booked sessions. Please try again later.');
      }
    };

    fetchBookedSessions();
  }, []);

  const checkIfBookingExists = async (userId, sessionId) => {
    try {
      const response = await userApi.checkBookingExists(userId, sessionId);
      return response.data; // true if booking exists, false otherwise
    } catch (error) {
      console.error('Error checking booking existence:', error);
      return false;
    }
  };

  const handleOpenConfirm = async (session) => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      alert('You must be logged in to book a session.');
      return;
    }

    const isBooked = await checkIfBookingExists(user.id, session.id);

    if (isBooked) {
      alert('This session has already been booked.');
      return;
    }

    setSelectedSession(session);
    setShowConfirmBox(true);
    setUsernameInput('');
  };

  const handleConfirmBooking = async () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user || user.role !== 'user') {
      alert('Only users can book sessions.');
      return;
    }

    if (usernameInput !== user.username) {
      alert('Username does not match. Please try again.');
      return;
    }

    const booking = {
      userId: user.id,
      sessionId: selectedSession.id,
      title: selectedSession.title,
      date: selectedSession.date,
      time: selectedSession.duration, // Ensure this is in HH:mm:ss format
      subject: selectedSession.subject,
      tutor: selectedSession.tutor || 'TBA',
      price: parseFloat(selectedSession.price),
    };

    try {
      await userApi.bookSession(booking);
      setBookedSessionIds((prev) => [...prev, selectedSession.id]);
      setSuccessMessage(`Successfully booked: ${selectedSession.title}`);
      setSelectedSession(null);
      setShowConfirmBox(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error booking session:', error);
      alert(error.response?.data || 'An error occurred while booking the session. Please try again.');
    }
  };

  return (
    <div className="book-session">
      <h2>Available Sessions</h2>

      {successMessage && <div className="success">{successMessage}</div>}

      <div className="session-list">
        {sessions && sessions.length > 0 ? (
          sessions.map((session) => (
            <div className="session-card" key={session.id}>
              <h3>{session.title}</h3>
              <p><strong>Date:</strong> {session.date}</p>
              <p><strong>Time:</strong> {session.duration}</p>
              <p><strong>Subject:</strong> {session.subject}</p>
              <p><strong>Tutor:</strong> {session.tutor || 'TBA'}</p>
              <p><strong>Price:</strong> ${session.price} per hour</p>
              <button
                onClick={() => handleOpenConfirm(session)}
                disabled={bookedSessionIds.includes(session.id)}
              >
                {bookedSessionIds.includes(session.id) ? 'Already Booked' : 'Book Session'}
              </button>
            </div>
          ))
        ) : (
          <p>No sessions available at the moment.</p>
        )}
      </div>

      {showConfirmBox && selectedSession && (
        <div className="confirm-box">
          <h4>Confirm Booking</h4>
          <div className="session-details">
            <h3>{selectedSession.title}</h3>
            <p><strong>Date:</strong> {selectedSession.date}</p>
            <p><strong>Time:</strong> {selectedSession.duration}</p>
            <p><strong>Subject:</strong> {selectedSession.subject}</p>
            <p><strong>Tutor:</strong> {selectedSession.tutor || 'TBA'}</p>
            <p><strong>Price:</strong> ${selectedSession.price} per hour</p>
          </div>
          <label>Enter your username to confirm:</label>
          <input
            type="text"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            placeholder="Enter your username"
          />
          <div className="confirm-buttons">
            <button onClick={handleConfirmBooking}>Confirm Booking</button>
            <button onClick={() => setShowConfirmBox(false)} className="cancel">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookSession;
