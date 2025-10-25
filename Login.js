import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import '../styles/Login.css';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setAuthTokens, setUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Get JWT tokens
      const response = await api.post('users/login/', {
        email: credentials.email,
        password: credentials.password,
      });
      setAuthTokens(response.data);

      // Wait for tokens to be set in localStorage before fetching profile
      setTimeout(async () => {
        try {
          const profileRes = await api.get('users/profile/');
          setUser(profileRes.data);
          navigate('/dashboard');
        } catch (profileErr) {
          setError('Failed to fetch user profile.');
        }
      }, 0);

    } catch (err) {
      console.log('Login error:', err.response);
      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        'Invalid email or password'
      );
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Email"
          value={credentials.email}
          onChange={e => setCredentials({ ...credentials, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={e => setCredentials({ ...credentials, password: e.target.value })}
          required
        />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default Login;