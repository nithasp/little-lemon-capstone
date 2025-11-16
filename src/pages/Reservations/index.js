import React, { useReducer } from 'react';
import BookingForm, { initializeTimes, updateTimes } from './BookingForm/BookingForm';
import './index.css';

const BookingPage = () => {
  // Manage availableTimes state in parent component
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  return (
    <main className="booking-page">
      <section className="booking-hero">
        <div className="booking-hero-content">
          <h1>Reserve a Table</h1>
          <p>Experience authentic Mediterranean cuisine at Little Lemon</p>
        </div>
      </section>
      
      <section className="booking-form-section">
        <div className="booking-form-container">
          <h2>Book Your Table</h2>
          <p className="form-description">
            Fill out the form below to reserve your table. We look forward to serving you!
          </p>
          <BookingForm 
            availableTimes={availableTimes} 
            dispatch={dispatch} 
          />
        </div>
      </section>
    </main>
  );
};

export default BookingPage;

