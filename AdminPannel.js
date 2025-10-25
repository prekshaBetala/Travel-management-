import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

const AdminPannel = () => {
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [cars, setCars] = useState([]);

  const [newFlight, setNewFlight] = useState({ airline: '', from: '', to: '', departure: '', arrival: '', price: '' });
  const [newHotel, setNewHotel] = useState({ name: '', location: '', price: '', rating: '' });
  const [newCar, setNewCar] = useState({ make: '', model: '', type: '', price: '' });

  // Load initial data from backend
  useEffect(() => {
    api.get('flights/').then(res => setFlights(res.data));
    api.get('hotels/').then(res => setHotels(res.data));
    api.get('cars/').then(res => setCars(res.data));
  }, []);

  // Add Flight
  const addFlight = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('flights/', newFlight);
      setFlights([...flights, res.data]);
      setNewFlight({ airline: '', from: '', to: '', departure: '', arrival: '', price: '' });
    } catch (err) {
      alert('Failed to add flight');
    }
  };

  // Add Hotel
  const addHotel = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('hotels/', newHotel);
      setHotels([...hotels, res.data]);
      setNewHotel({ name: '', location: '', price: '', rating: '' });
    } catch (err) {
      alert('Failed to add hotel');
    }
  };

  // Add Car
  const addCar = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('cars/', newCar);
      setCars([...cars, res.data]);
      setNewCar({ make: '', model: '', type: '', price: '' });
    } catch (err) {
      alert('Failed to add car');
    }
  };

  // Delete Flight
  const deleteFlight = async (id) => {
    try {
      await api.delete(`flights/${id}/`);
      setFlights(flights.filter(f => f.id !== id));
    } catch (err) {
      alert('Failed to delete flight');
    }
  };

  // Delete Hotel
  const deleteHotel = async (id) => {
    try {
      await api.delete(`hotels/${id}/`);
      setHotels(hotels.filter(h => h.id !== id));
    } catch (err) {
      alert('Failed to delete hotel');
    }
  };

  // Delete Car
  const deleteCar = async (id) => {
    try {
      await api.delete(`cars/${id}/`);
      setCars(cars.filter(c => c.id !== id));
    } catch (err) {
      alert('Failed to delete car');
    }
  };

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>
      {/* Flights */}
      <section>
        <h3>Manage Flights</h3>
        <form onSubmit={addFlight}>
          <input type="text" placeholder="Airline" value={newFlight.airline} onChange={e => setNewFlight({...newFlight, airline: e.target.value})} />
          <input type="text" placeholder="From" value={newFlight.from} onChange={e => setNewFlight({...newFlight, from: e.target.value})} />
          <input type="text" placeholder="To" value={newFlight.to} onChange={e => setNewFlight({...newFlight, to: e.target.value})} />
          <input type="date" placeholder="Departure" value={newFlight.departure} onChange={e => setNewFlight({...newFlight, departure: e.target.value})} />
          <input type="date" placeholder="Arrival" value={newFlight.arrival} onChange={e => setNewFlight({...newFlight, arrival: e.target.value})} />
          <input type="number" placeholder="Price" value={newFlight.price} onChange={e => setNewFlight({...newFlight, price: e.target.value})} />
          <button type="submit">Add Flight</button>
        </form>
        <ul>
          {flights.map(f => (
            <li key={f.id}>
              {f.airline}: {f.from} to {f.to} - ${f.price}
              <button onClick={() => deleteFlight(f.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
      {/* Hotels */}
      <section>
        <h3>Manage Hotels</h3>
        <form onSubmit={addHotel}>
          <input type="text" placeholder="Name" value={newHotel.name} onChange={e => setNewHotel({...newHotel, name: e.target.value})} />
          <input type="text" placeholder="Location" value={newHotel.location} onChange={e => setNewHotel({...newHotel, location: e.target.value})} />
          <input type="number" placeholder="Price" value={newHotel.price} onChange={e => setNewHotel({...newHotel, price: e.target.value})} />
          <input type="number" placeholder="Rating" value={newHotel.rating} onChange={e => setNewHotel({...newHotel, rating: e.target.value})} />
          <button type="submit">Add Hotel</button>
        </form>
        <ul>
          {hotels.map(h => (
            <li key={h.id}>
              {h.name} in {h.location} - ${h.price}
              <button onClick={() => deleteHotel(h.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
      {/* Cars */}
      <section>
        <h3>Manage Cars</h3>
        <form onSubmit={addCar}>
          <input type="text" placeholder="Make" value={newCar.make} onChange={e => setNewCar({...newCar, make: e.target.value})} />
          <input type="text" placeholder="Model" value={newCar.model} onChange={e => setNewCar({...newCar, model: e.target.value})} />
          <input type="text" placeholder="Type" value={newCar.type} onChange={e => setNewCar({...newCar, type: e.target.value})} />
          <input type="number" placeholder="Price" value={newCar.price} onChange={e => setNewCar({...newCar, price: e.target.value})} />
          <button type="submit">Add Car</button>
        </form>
        <ul>
          {cars.map(c => (
            <li key={c.id}>
              {c.make} {c.model} - ${c.price}
              <button onClick={() => deleteCar(c.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminPannel;