import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { authTokens } = useContext(AuthContext);
  const flight = location.state?.flight;
  const hotel = location.state?.hotel;
  const car = location.state?.car;

  const handlePayment = () => {
    alert('Processing Payment...');

    if (!authTokens) {
      alert('You must be logged in to complete the booking.');
      return;
    }

    const bookingData = {
      flight: flight?.id || null,
      hotel: hotel?.id || null,
      car: car?.id || null,
      date: new Date().toISOString(),
    };

    api.post('bookings/', bookingData, {
  headers: { Authorization: `Bearer ${authTokens?.access}` }
})
.then(() => {
  alert('Payment Successful! Booking Confirmed.');
  navigate('/bookings');
})
.catch(err => {
  console.error("Booking Error:", err.response?.data || err.message); // Extract readable error message
  alert(`Booking failed! Reason: ${err.response?.data?.detail || "Unknown error"}`);
});

    
  };

  if (!flight && !hotel && !car) return <p>Error: No booking details found.</p>;

  return (
    <div>
      <h2>Payment</h2>
      {flight && <p>Flight: {flight.airline} - ${flight.price}</p>}
      {hotel && <p>Hotel: {hotel.name} - ${hotel.price}</p>}
      {car && <p>Car Rental: {car.brand} {car.name} - ${car.price_per_day}</p>}
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
};

export default Payment;
