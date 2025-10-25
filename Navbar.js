import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Navbar.css';



const Navbar = () => {
  const navigate = useNavigate();
  const { authTokens, logoutUser } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        TravelApp
      </Link>
      <div className="navbar-links">
        <Link to="/flights" className="navbar-link">Flights</Link>
        <Link to="/hotels" className="navbar-link">Hotels</Link>
        <Link to="/cars" className="navbar-link">Cars</Link>
        <Link to="/bookings" className="navbar-link">My Bookings</Link>
        {authTokens && (
          <Link to="/dashboard" className="navbar-link">Dashboard</Link>
        )}
      </div>
      <div className="navbar-auth">
        {authTokens ? (
          <button className="navbar-btn" onClick={logoutUser}>
            Logout
          </button>
        ) : (
          <>
            <button className="navbar-btn" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="navbar-btn" onClick={() => navigate('/register')}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;