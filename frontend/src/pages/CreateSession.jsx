import React, { useState } from 'react';
import './CreateSession.css';
import userApi from '../api'; // Import the API functions

const CreateSession = () => {
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    duration: '',
    subject: '',
    price: '', // Add price field
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDuplicateSession, setIsDuplicateSession] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setIsDuplicateSession(false); // Reset duplicate session check when user changes input
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.date.trim()) newErrors.date = 'Date is required';
    if (!formData.duration.trim()) newErrors.duration = 'Duration is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setSuccess(false);
    setIsDuplicateSession(false);

    try {
      const user = JSON.parse(localStorage.getItem('user')); // Get the logged-in user's details
      const sessionData = {
        ...formData,
        username: user.username, // Add the username to the session data
      };

      // Send the session data to the backend
      await userApi.createSession(sessionData);

      // Reset the form after successful creation
      setFormData({ title: '', date: '', duration: '', subject: '', price: '' });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setIsDuplicateSession(true);
      } else {
        setErrors({ global: err.response?.data || 'Failed to save session.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-session">
      <h2>Create a New Session</h2>

      {errors.global && <div className="error">{errors.global}</div>}
      {success && (
        <div className="success">
          Session created successfully! You can now view it in the available sessions list.
        </div>
      )}
      {isDuplicateSession && (
        <div className="error">This session already exists and cannot be created again.</div>
      )}

      <form onSubmit={handleSubmit} className="session-form" noValidate>
        <label htmlFor="title">Title:</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <div className="error">{errors.title}</div>}

        <label htmlFor="date">Date:</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <div className="error">{errors.date}</div>}

        <label htmlFor="duration">Duration:</label>
        <input
          id="duration"
          type="time"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
        />
        {errors.duration && <div className="error">{errors.duration}</div>}

        <label htmlFor="subject">Subject:</label>
        <input
          id="subject"
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
        />
        {errors.subject && <div className="error">{errors.subject}</div>}

        <label htmlFor="price">Price (per hour):</label>
        <input
          id="price"
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price per hour"
        />
        {errors.price && <div className="error">{errors.price}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Session'}
        </button>
      </form>
    </div>
  );
};

export default CreateSession;
