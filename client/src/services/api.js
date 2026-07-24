import axios from 'axios';

// Create Axios API instance
const API = axios.create({
  baseURL: 'https://expense-tracker-76ge.onrender.com/api'
});

// Attach Authorization header with JWT token for every request
API.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    const { token } = JSON.parse(user);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
