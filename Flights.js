import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { authTokens } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('flights/')
      .then(response => setFlights(response.data))
      .catch(error => console.error("Error fetching flights:", error));
  }, []);

  const filteredFlights = flights.filter(flight =>
    (flight.origin || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (flight.destination || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (flight.airline || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookNow = (flight) => {
    if (!authTokens) {
      alert('Please log in to book a flight.');
      return;
    }
    navigate('/payment', { state: { flight } });
  };

  return (
    <div className="flights-page">
      <h2>Flights</h2>
      <input
        type="text"
        placeholder="Search by departure or arrival city"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <ul className="flight-list">
        {filteredFlights.map(flight => (
          <li key={flight.id}>
            <h3>{flight.airline}</h3>
            <p>{flight.origin} to {flight.destination}</p>
            <p>Departure: {flight.departure_time}</p>
            <p>Price: ${flight.price}</p>
            <button onClick={() => handleBookNow(flight)}>Book Now</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Flights;
