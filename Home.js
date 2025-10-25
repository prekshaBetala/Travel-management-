import React from 'react';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-hero" style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)',
      color: '#222'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        Welcome to <span style={{ color: '#007bff' }}>Travel Booking App</span>
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        Find and book <b>flights</b>, <b>hotels</b>, and <b>cars</b> for your next trip!
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          className="home-btn"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            borderRadius: '25px',
            border: 'none',
            background: '#007bff',
            color: '#fff',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onClick={() => navigate('/flights')}
        >
          Book a Flight
        </button>
        <button
          className="home-btn"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            borderRadius: '25px',
            border: 'none',
            background: '#28a745',
            color: '#fff',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onClick={() => navigate('/hotels')}
        >
          Book a Hotel
        </button>
        <button
          className="home-btn"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            borderRadius: '25px',
            border: 'none',
            background: '#ffc107',
            color: '#222',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onClick={() => navigate('/cars')}
        >
          Book a Car
        </button>
      </div>
      <div style={{ marginTop: '2.5rem', fontSize: '1rem', color: '#555' }}>
        <span>Already have an account? </span>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: '#007bff',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
          onClick={() => navigate('/login')}
        >
          Login
        </button>
        <span> or </span>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: '#28a745',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
          onClick={() => navigate('/register')}
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default Home;
