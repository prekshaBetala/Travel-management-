import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { authTokens } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('cars/')
      .then(response => setCars(response.data))
      .catch(error => console.error("Error fetching cars:", error));
  }, []);

  const filteredCars = cars.filter(car =>
    (car.brand || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (car.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (car.car_type || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookNow = (car) => {
    if (!authTokens) {
      alert('Please log in to book a car.');
      return;
    }
    navigate('/payment', { state: { car } });
  };

  return (
    <div className="cars-page">
      <h2>Cars</h2>
      <input
        type="text"
        placeholder="Search by make, model, or type"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <ul className="car-list">
        {filteredCars.map(car => (
          <li key={car.id}>
            <h3>{car.brand} {car.name}</h3>
            <p>Type: {car.car_type}</p>
            <p>Price per day: ${car.price_per_day}</p>
            <button onClick={() => handleBookNow(car)}>Book Now</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Cars;
