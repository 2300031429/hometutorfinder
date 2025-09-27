// pages/Home.jsx
import React from 'react';
import './Home.css';
import main from '../assets/main.png'; // Ensure the path to the image is correct

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <img
          src={main} // Use the imported image
          alt="Tutoring"
          className="hero-image"
        />
        <div className="hero-content">
          <h1 className="fade-in">Welcome to HomeTutor</h1>
          <p className="fade-in delay-1">
            A platform that connects students with expert tutors for personalized learning.
          </p>
          <p className="fade-in delay-2">
            Whether you're struggling with a subject or want to excel further, we make it easy to
            find the right tutor tailored to your needs, schedule, and location.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="feature-card fade-in-up">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Personalized Learning"
          />
          <h3>Personalized Learning</h3>
          <p>One-on-one sessions designed to match your learning pace and style.</p>
        </div>
        <div className="feature-card fade-in-up delay-1">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1150/1150703.png"
            alt="Flexible Scheduling"
          />
          <h3>Flexible Scheduling</h3>
          <p>Book lessons at times that work best for you, including weekends.</p>
        </div>
        <div className="feature-card fade-in-up delay-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1087/1087923.png"
            alt="Verified Tutors"
          />
          <h3>Verified Tutors</h3>
          <p>Every tutor is background-checked and reviewed by real students.</p>
        </div>
        <div className="feature-card fade-in-up delay-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
            alt="Communication Tools"
          />
          <h3>Seamless Communication</h3>
          <p>In-platform messaging to help students and tutors coordinate easily.</p>
        </div>
        <div className="feature-card fade-in-up delay-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
            alt="Satisfaction Guarantee"
          />
          <h3>100% Satisfaction</h3>
          <p>If you're not satisfied, your first session is completely free.</p>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="how-it-works fade-in">
        <h2>How It Works</h2>
        <ol>
          <li>Search for tutors based on your needs.</li>
          <li>View detailed profiles with qualifications, subjects, and reviews.</li>
          <li>Choose a tutor and schedule a session that fits your calendar.</li>
          <li>Learn effectively through personalized one-on-one sessions.</li>
        </ol>
      </div>

      {/* Benefits Section */}
      <div className="benefits fade-in-up">
        <h2>Why Use HomeTutor?</h2>
        <ul>
          <li>✓ Save time and effort finding quality tutors.</li>
          <li>✓ Get academic support anytime, anywhere.</li>
          <li>✓ Improve grades and build confidence.</li>
          <li>✓ Trusted by hundreds of students and parents.</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
