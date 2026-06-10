import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingAPI } from '../api/api';
import './MyBookingsPage.css';

function MyBookingsPage({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchUserBookings();
    }
  }, [user]);

  const fetchUserBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingAPI.getUserBookings(user.id);
      setBookings(response.data);
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingAPI.cancelBooking(bookingId);
        fetchUserBookings(); // Refresh list
      } catch (err) {
        alert('Failed to cancel booking');
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'PENDING': return 'pending';
      case 'APPROVED': return 'approved';
      case 'COMPLETED': return 'completed';
      case 'REJECTED': return 'rejected';
      case 'CANCELLED': return 'cancelled';
      default: return '';
    }
  };

  if (loading) return <div className="page-loading">Loading your bookings...</div>;

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="page-header">
          <h1>My Bookings</h1>
          <button className="home-button" onClick={() => navigate('/')}>
            ← Continue Browsing
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>You haven't made any bookings yet.</p>
            <button onClick={() => navigate('/')}>Browse Cars</button>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3>Booking #{booking.id}</h3>
                  <span className={`status ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="booking-details">
                  <div className="detail-row">
                    <span className="label">Car</span>
                    <span className="value">{booking.carBrand} {booking.carModel}</span>
                  </div>

                  <div className="detail-row">
                    <span className="label">Pick-up Date</span>
                    <span className="value">{new Date(booking.startDate).toLocaleDateString()}</span>
                  </div>

                  <div className="detail-row">
                    <span className="label">Return Date</span>
                    <span className="value">{new Date(booking.endDate).toLocaleDateString()}</span>
                  </div>

                  <div className="detail-row">
                    <span className="label">Total Amount</span>
                    <span className="value price">${booking.totalAmount}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  {booking.status === 'PENDING' && (
                    <button
                      className="cancel-button"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  )}
                  {booking.status === 'APPROVED' && (
                    <button className="completed-button" disabled>
                      Approved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookingsPage;