import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', 
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  
  // Use user ID if available in localStorage (set during login/checkAuth ideally)
  // For now rely on token for backend to identify user via getUser()
  // But gateway proxy logic might need X-User-Id still?
  // GatewayController gets user from token via getUser() then sets X-User-Id header for downstream service.
  // So we DON'T need to send X-User-Id from frontend if Gateway does it.
  // EXCEPT for public routes where user is not logged in? Gateway handles guest logic.
  
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      // window.location.href = '/login'; // Optional: force redirect
    }
    return Promise.reject(error);
  }
);

export default api;
