import React from 'react';

import './CarCard.css';
import { getCarImagePath } from '../utils/carImageUtils';



function CarCard({ car, onBookClick }) {
  const imagePath = getCarImagePath(car);

  return (

    <div className="car-card">

      <div className="car-image-container">

        {imagePath ? (

          <img src={imagePath} alt={`${car.brand} ${car.model}`} className="car-card-image" />

        ) : (

          <div className="car-icon">🚗</div>

        )}

      </div>

      <div className="car-info">

        <h3>{car.brand} {car.model}</h3>

        <p className="car-details">

          {car.type} • {car.fuelType} • {car.year}

        </p>

        <p className="car-price">${car.dailyPrice}/day</p>

        <p className={`car-status ${car.status.toLowerCase()}`}>

          {car.status}

        </p>

      </div>

      <button

        className="book-button"

        onClick={() => onBookClick(car)}

        disabled={car.status !== 'AVAILABLE'}

      >

        {car.status === 'AVAILABLE' ? 'Book Now' : 'Not Available'}

      </button>

    </div>

  );

}



export default CarCard;
