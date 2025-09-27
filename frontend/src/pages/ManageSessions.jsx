// src/pages/ManageSessions.jsx
import React, { useState, useEffect } from 'react';
import userApi from '../api'; // Import the API functions
import './ManageSessions.css';
const ManageSessions = () => {
  const [sessions, setSessions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSessionsAndBookings = async () => {
      try {
        const sessionsResponse = await userApi.getAllSessions();
        setSessions(sessionsResponse.data);

        const bookingsResponse = await userApi.getAllBookings();
        setBookings(bookingsResponse.data);
      } catch (err) {
        console.error('Error fetching sessions or bookings:', err);
        setError('Failed to fetch sessions or bookings. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSessionsAndBookings();
  }, []);

  const isSessionBooked = (sessionId) => {
    return bookings.find((booking) => booking.sessionId === sessionId);
  };

  return (
    <div>
      <h2>Manage Sessions</h2>
      {loading ? (
        <p>Loading sessions...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Session Title</th>
              <th>Date</th>
              <th>Subject</th>
              <th>Price</th>
              <th>Status</th>
              <th>Booked By</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => {
              const booking = isSessionBooked(session.id);
              return (
                <tr key={session.id}>
                  <td>{session.title}</td>
                  <td>{session.date}</td>
                  <td>{session.subject}</td>
                  <td>${session.price}</td>
                  <td>{booking ? 'Booked' : 'Available'}</td>
                  <td>
                    {booking
                      ? `${booking.userId} (User ID)` // Replace with user details if available
                      : 'N/A'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageSessions;
