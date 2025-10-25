import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';


const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { authTokens } = useContext(AuthContext);

  useEffect(() => {
    if (!authTokens) {
      navigate('/login');
      return;
    }
    api.get('users/profile/')
      .then(res => setUser(res.data))
      .catch(err => {
        console.error('Failed to load user data', err);
        navigate('/login');
      });
  }, [navigate, authTokens]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>Welcome, {user.username}!</h2>
      {/* Render more user info here */}
    </div>
  );
};

export default Dashboard;
