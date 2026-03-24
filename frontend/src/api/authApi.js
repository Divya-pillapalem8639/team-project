// import api from './axiosInstance'
// export const registerUser = (data) => api.post('/auth/register', data)
// export const loginUser   = (data) => api.post('/auth/login', data)


import api from './axiosInstance';

// Change the endpoint from '/register' to '/auth/register'
export const registerUser = (userData) => {
  return api.post('/auth/register', userData);
};

// Also make sure your login is hitting the right path
export const loginUser = (userData) => {
  return api.post('/auth/login', userData);
};