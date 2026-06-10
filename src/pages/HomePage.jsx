import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CarCard from '../components/CarCard';
import { carAPI } from '../api/api';
import './HomePage.css';

function HomePage({ user }) {
  const [cars, setCars] = useState([]);
  const [searchBrand, setSearchBrand] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch cars when page loads
  useEffect(() => {
    fetchAvailableCars();
  }, []);

  const fetchAvailableCars = async () => {
    try {
      setLoading(true);
      const response = await carAPI.getAvailableCars();
      setCars(response.data);
    } catch (err) {
      setError('Failed to load cars');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchBrand.trim()) {
      fetchAvailableCars();
      return;
    }

    try {
      setLoading(true);
      const response = await carAPI.searchCars(searchBrand);
      setCars(response.data);
    } catch (err) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (car) => {
    // Redirect to booking page with car ID
    navigate(`/booking/${car.id}`);
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Find Your Perfect Ride</h1>
        <p>Browse our fleet of quality vehicles</p>
      </div>

      <div className="container">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by brand (e.g., Toyota, Honda)..."
            value={searchBrand}
            onChange={(e) => setSearchBrand(e.target.value)}
          />
          <button type="submit">Search</button>
          <button
            type="button"
            onClick={fetchAvailableCars}
            className="secondary"
          >
            Clear
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading cars...</div>
        ) : cars.length === 0 ? (
          <div className="no-results">No cars available</div>
        ) : (
          <div className="cars-list">
            {cars.map(car => (
              <CarCard
                key={car.id}
                car={car}
                onBookClick={handleBookClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;