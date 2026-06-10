import axios from 'axios';

// This is the backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Create an axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API calls
export const userAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (email, password) => api.post('/users/login', { email, password }),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
};

// Car API calls
export const carAPI = {
  getAvailableCars: () => api.get('/cars/available'),
  getCarById: (id) => api.get(`/cars/${id}`),
  getAllCars: () => api.get('/cars'),
  searchCars: (brand) => api.get('/cars/search', { params: { brand } }),
  addCar: (carData) => api.post('/cars', carData),
  updateCar: (id, carData) => api.put(`/cars/${id}`, carData),
  deleteCar: (id) => api.delete(`/cars/${id}`),
};

// Booking API calls
export const bookingAPI = {
  createBooking: (userId, carId, bookingData) =>
    api.post('/bookings', bookingData, { params: { userId, carId } }),
  getAllBookings: () => api.get('/bookings'),
  getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
  getBookingById: (id) => api.get(`/bookings/${id}`),
  approveBooking: (id) => api.put(`/bookings/${id}/approve`),
  rejectBooking: (id) => api.put(`/bookings/${id}/reject`),
  cancelBooking: (id) => api.put(`/bookings/${id}/cancel`),
  completeBooking: (id) => api.put(`/bookings/${id}/complete`),
};

export default api;