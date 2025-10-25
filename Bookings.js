import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Bookings = () => {
  const { authTokens } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authTokens) {
      setLoading(false);
      return;
    }

    console.log("Auth Token Before Request:", authTokens?.access); // Debug token
    console.log("Auth Token:", localStorage.getItem("authTokens"));

    api.get('bookings/', {
      headers: { Authorization: `Bearer ${authTokens?.access}` }
    })
    .then(res => {
      console.log("Bookings API Response:", res.data);
      setBookings(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    })
    .catch(err => {
      console.error("Error fetching bookings:", err.response?.data || err.message);
      setError('Failed to fetch bookings. Please check authentication.');
      setLoading(false);
    });
  }, [authTokens]);

  if (!authTokens) {
    return <div className="bookings-page"><h2>My Bookings</h2><p>Please log in to view your bookings.</p></div>;
  }

  if (loading) return <div className="bookings-page"><p>Loading...</p></div>;

  if (error) return <div className="bookings-page"><p className="error">{error}</p></div>;

  if (!Array.isArray(bookings) || bookings.length === 0) {
    return <div className="bookings-page"><h2>My Bookings</h2><p>No bookings yet.</p></div>;
  }

  return (
    <div className="bookings-page">
      <h2>My Bookings</h2>
      <ul>
        {bookings.map((booking, index) => (
          <li key={index}>
            {booking.flight && (
              <div>
                <strong>Flight:</strong> {booking.flight.airline} from {booking.flight.from} to {booking.flight.to} on {booking.date}
              </div>
            )}
            {booking.hotel && (
              <div>
                <strong>Hotel:</strong> {booking.hotel.name} in {booking.hotel.location} from {booking.checkin} to {booking.checkout}
              </div>
            )}
            {booking.car && (
              <div>
                <strong>Car:</strong> {booking.car.make} {booking.car.model} on {booking.date}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Bookings;
