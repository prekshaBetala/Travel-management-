import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import '../styles/Register.css';

const Register = () => {
  const [details, setDetails] = useState({ username: '', email: '', password: '', confirm: '', is_customer: true, is_admin: false });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (details.password !== details.confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      await api.post('users/register/', {
        username: details.username,
        email: details.email,
        password: details.password,
        password2: details.confirm,
        is_customer: details.is_customer,
        is_admin: details.is_admin,
      });
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.email?.[0] ||
        err.response?.data?.username?.[0] ||
        err.response?.data?.password?.[0] ||
        'Registration failed'
      );
    }
  };

  return (
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <input
          type="text"
          placeholder="Username"
          value={details.username}
          onChange={e => setDetails({ ...details, username: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={details.email || ''}
          onChange={e => setDetails({ ...details, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={details.password}
          onChange={e => setDetails({ ...details, password: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={details.confirm}
          onChange={e => setDetails({ ...details, confirm: e.target.value })}
          required
        />
        <label>
          <input
            type="checkbox"
            checked={details.is_customer}
            onChange={e => setDetails({ ...details, is_customer: e.target.checked })}
          /> Customer
        </label>
        <label>
          <input
            type="checkbox"
            checked={details.is_admin}
            onChange={e => setDetails({ ...details, is_admin: e.target.checked })}
          /> Admin
        </label>
        <button type="submit">Register</button>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
      </form>
    </div>
  );
};

export default Register;