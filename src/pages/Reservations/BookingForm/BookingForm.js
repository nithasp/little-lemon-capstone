import React, { useState, useReducer, useEffect } from 'react';
import { fetchAPI } from '../../../core/services/mockService';
import './BookingForm.css';

// Initialize available times
export const initializeTimes = () => {
  const today = new Date();
  return fetchAPI(today);
};

// Update times based on selected date
export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(new Date(action.date));
    default:
      return state;
  }
};

const BookingForm = ({ onSubmit }) => {
  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];
  
  // Form state
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('Birthday');
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  // Update available times when date changes
  useEffect(() => {
    dispatch({ type: 'UPDATE_TIMES', date });
    // Set the first available time as default if not set
    if (availableTimes.length > 0 && !time) {
      setTime(availableTimes[0]);
    }
  }, [date]);

  // Set initial time when available times are loaded
  useEffect(() => {
    if (availableTimes.length > 0 && !time) {
      setTime(availableTimes[0]);
    }
  }, [availableTimes, time]);

  // Validation functions
  const validateDate = (dateValue) => {
    return dateValue >= today;
  };

  const validateTime = (timeValue) => {
    return timeValue !== '' && availableTimes.includes(timeValue);
  };

  const validateGuests = (guestsValue) => {
    return guestsValue >= 1 && guestsValue <= 10;
  };

  const validateOccasion = (occasionValue) => {
    return occasionValue !== '';
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    if (!validateDate(date) || !validateTime(time) || !validateGuests(guests) || !validateOccasion(occasion)) {
      alert('Please fill out all fields correctly');
      return;
    }
    
    const formData = {
      date,
      time,
      guests,
      occasion
    };
    
    console.log('Reservation Data:', formData);
    
    // Call onSubmit if provided (for testing and parent components)
    if (onSubmit) {
      onSubmit(formData);
    }
    
    // Show success message
    alert(`Reservation submitted!\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nOccasion: ${occasion}`);
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={today}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        >
          {availableTimes.length === 0 ? (
            <option value="">No times available</option>
          ) : (
            availableTimes.map((availableTime) => (
              <option key={availableTime} value={availableTime}>
                {availableTime}
              </option>
            ))
          )}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          placeholder="1"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(parseInt(e.target.value))}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          required
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
        </select>
      </div>

      <button type="submit" className="submit-btn">
        Make Your Reservation
      </button>
    </form>
  );
};

export default BookingForm;

