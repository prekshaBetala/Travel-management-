import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { authTokens } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('hotels/')
      .then(response => setHotels(response.data))
      .catch(error => console.error("Error fetching hotels:", error));
  }, []);

  const filteredHotels = hotels.filter(hotel =>
    (hotel.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (hotel.location || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookHotel = (hotel) => {
    if (!authTokens) {
      alert('Please log in to book a hotel.');
      return;
    }
    navigate('/payment', { state: { hotel } });
  };

  return (
    <div className="hotels-page">
      <h2>Hotels</h2>
      <input
        type="text"
        placeholder="Search by city or hotel name"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <ul className="hotel-list">
        {filteredHotels.map(hotel => (
          <li key={hotel.id}>
            <h3>{hotel.name}</h3>
            <p>Location: {hotel.location}</p>
            <p>Price per night: ${hotel.price}</p>
            <button onClick={() => handleBookHotel(hotel)}>Book Now</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Hotels;
