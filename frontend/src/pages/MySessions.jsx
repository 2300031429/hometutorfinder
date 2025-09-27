import React, { useState, useEffect } from 'react';
import userApi from '../api';
import './MySessions.css';

const MySessions = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.id) {
          const response = await userApi.getBookingsByUserId(user.id);
          setBookings(response.data);
        } else {
          alert('User not logged in.');
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
        alert('Failed to fetch bookings. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleWithdrawBooking = async (bookingId) => {
    try {
      await userApi.deleteBooking(bookingId); // Call the API to delete the booking
      setBookings((prevBookings) => prevBookings.filter((booking) => booking.id !== bookingId)); // Update the UI
      alert('Booking withdrawn successfully.');
    } catch (error) {
      console.error('Error withdrawing booking:', error);
      alert('Failed to withdraw booking. Please try again later.');
    }
  };

  if (loading) {
    return <p>Loading your sessions...</p>;
  }

  return (
    <div className="my-sessions">
      <h2>My Booked Sessions</h2>
      {bookings.length === 0 ? (
        <p>You have not booked any sessions yet.</p>
      ) : (
        <div className="session-list">
          {bookings.map((booking) => (
            <div className="session-card" key={booking.id}>
              <h3>{booking.title}</h3>
              <p><strong>Date:</strong> {booking.date}</p>
              <p><strong>Time:</strong> {booking.time}</p>
              <p><strong>Subject:</strong> {booking.subject}</p>
              <p><strong>Tutor:</strong> {booking.tutor || 'TBA'}</p>
              <p><strong>Price:</strong> ${booking.price}</p>
              <button
                className="withdraw-button"
                onClick={() => handleWithdrawBooking(booking.id)}
              >
                Withdraw Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MySessions;