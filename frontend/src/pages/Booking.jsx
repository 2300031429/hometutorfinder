// pages/Booking.jsx
import React from 'react';

const Booking = () => {
  return (
    <div className="booking">
      <h2>Book a Session</h2>
      <form>
        <input type="text" placeholder="Subject" required />
        <input type="date" required />
        <input type="time" required />
        <button type="submit">Book</button>
      </form>
    </div>
  );
};

export default Booking;
