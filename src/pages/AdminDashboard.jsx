import React, { useState, useEffect } from 'react';
import { carAPI, bookingAPI } from '../api/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [newCar, setNewCar] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    dailyPrice: '',
    fuelType: '',
    type: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [carsRes, bookingsRes] = await Promise.all([
        carAPI.getAllCars(),
        bookingAPI.getAllBookings() // Get ALL bookings for admin view
      ]);
      setCars(carsRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    try {
      await carAPI.addCar(newCar);
      setNewCar({
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        dailyPrice: '',
        fuelType: '',
        type: '',
        imageUrl: ''
      });
      fetchData();
      alert('Car added successfully!');
    } catch (err) {
      alert('Failed to add car');
    }
  };

  const handleDeleteCar = async (carId) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await carAPI.deleteCar(carId);
        fetchData();
      } catch (err) {
        alert('Failed to delete car');
      }
    }
  };

  const handleApproveBooking = async (bookingId) => {
    try {
      await bookingAPI.approveBooking(bookingId);
      fetchData();
    } catch (err) {
      alert('Failed to approve booking');
    }
  };

  const handleRejectBooking = async (bookingId) => {
    try {
      await bookingAPI.rejectBooking(bookingId);
      fetchData();
    } catch (err) {
      alert('Failed to reject booking');
    }
  };

  const stats = {
    totalCars: cars.length,
    availableCars: cars.filter(c => c.status === 'AVAILABLE').length,
    rentedCars: cars.filter(c => c.status === 'RENTED').length,
    totalBookings: bookings.length,
    pendingBookings: bookings.filter(b => b.status === 'PENDING').length,
    totalRevenue: bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)
  };

  if (loading) return <div className="admin-loading">Loading dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        {/* Dashboard Statistics */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <h1>Admin Dashboard</h1>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Cars</h3>
                <p className="stat-number">{stats.totalCars}</p>
              </div>

              <div className="stat-card">
                <h3>Available Cars</h3>
                <p className="stat-number available">{stats.availableCars}</p>
              </div>

              <div className="stat-card">
                <h3>Rented Cars</h3>
                <p className="stat-number rented">{stats.rentedCars}</p>
              </div>

              <div className="stat-card">
                <h3>Total Bookings</h3>
                <p className="stat-number">{stats.totalBookings}</p>
              </div>

              <div className="stat-card">
                <h3>Pending Bookings</h3>
                <p className="stat-number pending">{stats.pendingBookings}</p>
              </div>

              <div className="stat-card">
                <h3>Total Revenue</h3>
                <p className="stat-number revenue">${stats.totalRevenue}</p>
              </div>
            </div>

            <div className="tab-buttons">
              <button
                className={`tab-button ${activeTab === 'cars' ? 'active' : ''}`}
                onClick={() => setActiveTab('cars')}
              >
                Manage Cars
              </button>
              <button
                className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
                onClick={() => setActiveTab('bookings')}
              >
                Manage Bookings
              </button>
            </div>
          </div>
        )}

        {/* Manage Cars Tab */}
        {activeTab === 'cars' && (
          <div className="cars-management">
            <h2>Manage Cars</h2>

            <div className="add-car-section">
              <h3>Add New Car</h3>
              <form onSubmit={handleAddCar} className="add-car-form">
                <input
                  type="text"
                  placeholder="Brand"
                  value={newCar.brand}
                  onChange={(e) => setNewCar({...newCar, brand: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="Model"
                  value={newCar.model}
                  onChange={(e) => setNewCar({...newCar, model: e.target.value})}
                  required
                />
                <input
                  type="number"
                  placeholder="Year"
                  value={newCar.year}
                  onChange={(e) => setNewCar({...newCar, year: parseInt(e.target.value)})}
                  required
                />
                <input
                  type="number"
                  placeholder="Daily Price"
                  value={newCar.dailyPrice}
                  onChange={(e) => setNewCar({...newCar, dailyPrice: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="Fuel Type (e.g., Petrol, Diesel)"
                  value={newCar.fuelType}
                  onChange={(e) => setNewCar({...newCar, fuelType: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Type (e.g., Sedan, SUV)"
                  value={newCar.type}
                  onChange={(e) => setNewCar({...newCar, type: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Image URL"
                  value={newCar.imageUrl}
                  onChange={(e) => setNewCar({...newCar, imageUrl: e.target.value})}
                />
                <button type="submit">Add Car</button>
              </form>
            </div>

            <div className="cars-list">
              <h3>All Cars</h3>
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Brand</th>
                    <th>Model</th>
                    <th>Year</th>
                    <th>Daily Price</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map(car => (
                    <tr key={car.id}>
                      <td>
                        {car.imageUrl ? (
                          <img src={car.imageUrl} alt={`${car.brand} ${car.model}`} className="admin-car-thumb" />
                        ) : (
                          <span>🚗</span>
                        )}
                      </td>
                      <td>{car.brand}</td>
                      <td>{car.model}</td>
                      <td>{car.year}</td>
                      <td>${car.dailyPrice}</td>
                      <td>{car.type}</td>
                      <td><span className={`status ${car.status.toLowerCase()}`}>{car.status}</span></td>
                      <td>
                        <button
                          className="delete-button"
                          onClick={() => handleDeleteCar(car.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              className="back-button"
              onClick={() => setActiveTab('dashboard')}
            >
              ← Back to Dashboard
            </button>
          </div>
        )}

        {/* Manage Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bookings-management">
            <h2>Manage Bookings</h2>

            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User ID</th>
                  <th>Car</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td>#{booking.id}</td>
                    <td>{booking.userId}</td>
                    <td>{booking.carBrand} {booking.carModel}</td>
                    <td>{new Date(booking.startDate).toLocaleDateString()}</td>
                    <td>{new Date(booking.endDate).toLocaleDateString()}</td>
                    <td>${booking.totalAmount}</td>
                    <td><span className={`status ${booking.status.toLowerCase()}`}>{booking.status}</span></td>
                    <td>
                      {booking.status === 'PENDING' && (
                        <>
                          <button
                            className="approve-button"
                            onClick={() => handleApproveBooking(booking.id)}
                          >
                            Approve
                          </button>
                          <button
                            className="reject-button"
                            onClick={() => handleRejectBooking(booking.id)}
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              className="back-button"
              onClick={() => setActiveTab('dashboard')}
            >
              ← Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;