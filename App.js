import React, { useEffect } from 'react';
import { useNavigate, Routes, Route } from 'react-router-dom';
import { setNavigator } from './pages/navigation';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';
import Flights from './pages/Flights';
import Hotels from './pages/Hotels';
import Cars from './pages/Cars';
import Payment from './pages/Payment';
import './App.css';           // <-- Corrected import path
import './styles/Navbar.css';
import './styles/Home.css';
import './styles/Login.css';
import './styles/Register.css';
import './styles/Dashboard.css';

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    setNavigator(navigate);
  }, [navigate]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/payment" element={<Payment />} />
   

        <Route path="*" element={<div style={{ padding: '2rem', textAlign: 'center' }}>404 Not Found</div>} />
      </Routes>
    </>
  );
}

export default App;