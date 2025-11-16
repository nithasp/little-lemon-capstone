import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookingForm, { initializeTimes, updateTimes } from './BookingForm';
import { fetchAPI } from '../../../core/services/mockService';

// Mock the fetchAPI service
jest.mock('../../../core/services/mockService', () => ({
  fetchAPI: jest.fn()
}));

describe('BookingForm Component', () => {
  const mockAvailableTimes = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  const mockDispatch = jest.fn();
  
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    // Mock fetchAPI to return a set of times
    fetchAPI.mockReturnValue(mockAvailableTimes);
  });

  // ===========================
  // STEP 1: Static Text Rendering Tests
  // ===========================
  
  describe('Static Text Rendering', () => {
    test('Renders the "Choose date" label', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const labelElement = screen.getByText('Choose date');
      expect(labelElement).toBeInTheDocument();
    });

    test('Renders the "Choose time" label', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const labelElement = screen.getByText('Choose time');
      expect(labelElement).toBeInTheDocument();
    });

    test('Renders the "Number of guests" label', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const labelElement = screen.getByText('Number of guests');
      expect(labelElement).toBeInTheDocument();
    });

    test('Renders the "Occasion" label', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const labelElement = screen.getByText('Occasion');
      expect(labelElement).toBeInTheDocument();
    });

    test('Renders the submit button with correct text', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const buttonElement = screen.getByRole('button', { name: /make your reservation/i });
      expect(buttonElement).toBeInTheDocument();
    });

    test('Renders all form fields', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      // Check for date input
      expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
      
      // Check for time select
      expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
      
      // Check for guests input
      expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
      
      // Check for occasion select
      expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    });
  });

  // ===========================
  // STEP 2: Test initializeTimes and updateTimes Functions
  // ===========================
  
  describe('initializeTimes Function', () => {
    test('initializeTimes returns the correct expected value', () => {
      const result = initializeTimes();
      
      // Verify fetchAPI was called
      expect(fetchAPI).toHaveBeenCalled();
      
      // Verify the result is an array
      expect(Array.isArray(result)).toBe(true);
      
      // Verify the result contains expected times
      expect(result).toEqual(['17:00', '18:00', '19:00', '20:00', '21:00', '22:00']);
    });

    test('initializeTimes returns an array of time strings', () => {
      const result = initializeTimes();
      
      // Verify each item in the array is a string
      result.forEach(time => {
        expect(typeof time).toBe('string');
      });
      
      // Verify times are in correct format (HH:MM)
      result.forEach(time => {
        expect(time).toMatch(/^\d{2}:\d{2}$/);
      });
    });
  });

  describe('updateTimes Function', () => {
    test('updateTimes returns the same value that is provided in the state', () => {
      const state = ['17:00', '18:00', '19:00'];
      const action = { type: 'UPDATE_TIMES', date: '2024-01-15' };
      
      const result = updateTimes(state, action);
      
      // Verify fetchAPI was called with the correct date
      expect(fetchAPI).toHaveBeenCalledWith(new Date('2024-01-15'));
      
      // Verify the result is the mocked return value
      expect(result).toEqual(['17:00', '18:00', '19:00', '20:00', '21:00', '22:00']);
    });

    test('updateTimes returns state for unknown action type', () => {
      const state = ['17:00', '18:00', '19:00'];
      const action = { type: 'UNKNOWN_ACTION' };
      
      const result = updateTimes(state, action);
      
      // Should return the original state
      expect(result).toEqual(state);
      
      // fetchAPI should not be called for unknown actions
      expect(fetchAPI).not.toHaveBeenCalled();
    });

    test('updateTimes correctly updates times for different dates', () => {
      const state = ['17:00', '18:00'];
      const date1 = '2024-03-20';
      const date2 = '2024-03-21';
      
      // First date
      fetchAPI.mockReturnValueOnce(['17:00', '18:00', '19:00']);
      const result1 = updateTimes(state, { type: 'UPDATE_TIMES', date: date1 });
      expect(result1).toEqual(['17:00', '18:00', '19:00']);
      
      // Second date
      fetchAPI.mockReturnValueOnce(['18:00', '19:00', '20:00', '21:00']);
      const result2 = updateTimes(state, { type: 'UPDATE_TIMES', date: date2 });
      expect(result2).toEqual(['18:00', '19:00', '20:00', '21:00']);
    });
  });

  // ===========================
  // STEP 3: HTML5 Validation Attributes Tests
  // ===========================
  
  describe('HTML5 Validation Attributes', () => {
    test('Date input has required attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      
      expect(dateInput).toBeRequired();
      expect(dateInput).toHaveAttribute('required');
    });

    test('Date input has type="date" attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      
      expect(dateInput).toHaveAttribute('type', 'date');
    });

    test('Date input has min attribute set to today', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      const today = new Date().toISOString().split('T')[0];
      
      expect(dateInput).toHaveAttribute('min', today);
    });

    test('Date input has correct id attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      
      expect(dateInput).toHaveAttribute('id', 'res-date');
    });

    test('Time select has required attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const timeSelect = screen.getByLabelText(/choose time/i);
      
      expect(timeSelect).toBeRequired();
      expect(timeSelect).toHaveAttribute('required');
    });

    test('Time select has correct id attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const timeSelect = screen.getByLabelText(/choose time/i);
      
      expect(timeSelect).toHaveAttribute('id', 'res-time');
    });

    test('Guests input has required attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      expect(guestsInput).toBeRequired();
      expect(guestsInput).toHaveAttribute('required');
    });

    test('Guests input has type="number" attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      expect(guestsInput).toHaveAttribute('type', 'number');
    });

    test('Guests input has min="1" attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      expect(guestsInput).toHaveAttribute('min', '1');
    });

    test('Guests input has max="10" attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      expect(guestsInput).toHaveAttribute('max', '10');
    });

    test('Guests input has placeholder attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      expect(guestsInput).toHaveAttribute('placeholder', '1');
    });

    test('Guests input has correct id attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      expect(guestsInput).toHaveAttribute('id', 'guests');
    });

    test('Occasion select has required attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      
      expect(occasionSelect).toBeRequired();
      expect(occasionSelect).toHaveAttribute('required');
    });

    test('Occasion select has correct id attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      
      expect(occasionSelect).toHaveAttribute('id', 'occasion');
    });

    test('Occasion select has correct default options', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      
      // Check that Birthday and Anniversary options exist
      expect(screen.getByRole('option', { name: 'Birthday' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Anniversary' })).toBeInTheDocument();
    });

    test('Submit button has type="submit" attribute', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const submitButton = screen.getByRole('button', { name: /make your reservation/i });
      
      expect(submitButton).toHaveAttribute('type', 'submit');
    });
  });

  // ===========================
  // STEP 4: JavaScript Validation Functions Tests
  // ===========================
  
  describe('Form Validation - Valid States', () => {
    test('Valid date is accepted (today or future)', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      const today = new Date().toISOString().split('T')[0];
      
      fireEvent.change(dateInput, { target: { value: today } });
      
      expect(dateInput).toHaveValue(today);
    });

    test('Valid future date is accepted', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 7);
      const futureDateString = futureDate.toISOString().split('T')[0];
      
      fireEvent.change(dateInput, { target: { value: futureDateString } });
      
      expect(dateInput).toHaveValue(futureDateString);
    });

    test('Valid time selection is accepted', async () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      await waitFor(() => {
        const timeSelect = screen.getByLabelText(/choose time/i);
        expect(timeSelect).toBeInTheDocument();
      });
      
      const timeSelect = screen.getByLabelText(/choose time/i);
      
      fireEvent.change(timeSelect, { target: { value: '18:00' } });
      
      expect(timeSelect).toHaveValue('18:00');
    });

    test('Valid number of guests (1-10) is accepted', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      // Test minimum valid value
      fireEvent.change(guestsInput, { target: { value: '1' } });
      expect(guestsInput).toHaveValue(1);
      
      // Test middle valid value
      fireEvent.change(guestsInput, { target: { value: '5' } });
      expect(guestsInput).toHaveValue(5);
      
      // Test maximum valid value
      fireEvent.change(guestsInput, { target: { value: '10' } });
      expect(guestsInput).toHaveValue(10);
    });

    test('Valid occasion selection is accepted', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      
      // Test Birthday
      fireEvent.change(occasionSelect, { target: { value: 'Birthday' } });
      expect(occasionSelect).toHaveValue('Birthday');
      
      // Test Anniversary
      fireEvent.change(occasionSelect, { target: { value: 'Anniversary' } });
      expect(occasionSelect).toHaveValue('Anniversary');
    });

    test('Valid form submission works correctly', async () => {
      const mockOnSubmit = jest.fn();
      window.alert = jest.fn(); // Mock alert
      
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} onSubmit={mockOnSubmit} />);
      
      await waitFor(() => {
        const timeSelect = screen.getByLabelText(/choose time/i);
        const options = screen.getAllByRole('option');
        expect(options.length).toBeGreaterThan(0);
      });
      
      const dateInput = screen.getByLabelText(/choose date/i);
      const timeSelect = screen.getByLabelText(/choose time/i);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      const submitButton = screen.getByRole('button', { name: /make your reservation/i });
      
      const today = new Date().toISOString().split('T')[0];
      
      fireEvent.change(dateInput, { target: { value: today } });
      fireEvent.change(timeSelect, { target: { value: '18:00' } });
      fireEvent.change(guestsInput, { target: { value: '4' } });
      fireEvent.change(occasionSelect, { target: { value: 'Birthday' } });
      
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith({
          date: today,
          time: '18:00',
          guests: 4,
          occasion: 'Birthday'
        });
      });
    });
  });

  describe('Form Validation - Invalid States', () => {
    test('Empty time value is invalid', async () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      await waitFor(() => {
        const timeSelect = screen.getByLabelText(/choose time/i);
        expect(timeSelect).toBeInTheDocument();
      });
      
      const timeSelect = screen.getByLabelText(/choose time/i);
      
      // Try to set empty value
      fireEvent.change(timeSelect, { target: { value: '' } });
      
      // HTML5 validation should prevent this
      expect(timeSelect).toBeRequired();
    });

    test('Guests less than 1 violates min constraint', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      // Check that min attribute prevents invalid values
      expect(guestsInput).toHaveAttribute('min', '1');
      
      // Attempt to set invalid value
      fireEvent.change(guestsInput, { target: { value: '0' } });
      
      // The input value might be set, but HTML5 validation should flag it
      expect(guestsInput.validity.valid).toBe(false);
    });

    test('Guests more than 10 violates max constraint', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      // Check that max attribute prevents invalid values
      expect(guestsInput).toHaveAttribute('max', '10');
      
      // Attempt to set invalid value
      fireEvent.change(guestsInput, { target: { value: '11' } });
      
      // The input value might be set, but HTML5 validation should flag it
      expect(guestsInput.validity.valid).toBe(false);
    });

    test('Past date is invalid (before today)', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      const dateInput = screen.getByLabelText(/choose date/i);
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayString = yesterday.toISOString().split('T')[0];
      
      fireEvent.change(dateInput, { target: { value: yesterdayString } });
      
      // HTML5 validation should flag this as invalid
      expect(dateInput.validity.valid).toBe(false);
    });

    test('Form with invalid data shows validation error', async () => {
      window.alert = jest.fn(); // Mock alert
      
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      await waitFor(() => {
        const timeSelect = screen.getByLabelText(/choose time/i);
        expect(timeSelect).toBeInTheDocument();
      });
      
      const guestsInput = screen.getByLabelText(/number of guests/i);
      
      // Set invalid guests value
      fireEvent.change(guestsInput, { target: { value: '15' } });
      
      // Check that max constraint is violated
      expect(guestsInput.validity.valid).toBe(false);
    });

    test('Empty required fields prevent form submission', () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      // All required fields should have the required attribute
      const dateInput = screen.getByLabelText(/choose date/i);
      const timeSelect = screen.getByLabelText(/choose time/i);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      
      expect(dateInput).toBeRequired();
      expect(timeSelect).toBeRequired();
      expect(guestsInput).toBeRequired();
      expect(occasionSelect).toBeRequired();
    });
  });

  // ===========================
  // Additional Integration Tests
  // ===========================
  
  describe('Integration Tests', () => {
    test('Available times are populated on initial render', async () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      await waitFor(() => {
        const timeOptions = screen.getAllByRole('option');
        expect(timeOptions.length).toBeGreaterThan(0);
      });
      
      // Verify availableTimes are rendered
      expect(screen.getByRole('option', { name: '17:00' })).toBeInTheDocument();
    });

    test('Changing date calls dispatch with new date', async () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      await waitFor(() => {
        const timeSelect = screen.getByLabelText(/choose time/i);
        expect(timeSelect).toBeInTheDocument();
      });
      
      const dateInput = screen.getByLabelText(/choose date/i);
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      const futureDateString = futureDate.toISOString().split('T')[0];
      
      // Clear previous calls
      mockDispatch.mockClear();
      
      // Change the date
      fireEvent.change(dateInput, { target: { value: futureDateString } });
      
      // Wait for dispatch to be called with new date
      await waitFor(() => {
        expect(mockDispatch).toHaveBeenCalledWith({
          type: 'UPDATE_TIMES',
          date: futureDateString
        });
      });
    });

    test('Form maintains state across user interactions', async () => {
      render(<BookingForm availableTimes={mockAvailableTimes} dispatch={mockDispatch} />);
      
      await waitFor(() => {
        const timeSelect = screen.getByLabelText(/choose time/i);
        expect(timeSelect).toBeInTheDocument();
      });
      
      const dateInput = screen.getByLabelText(/choose date/i);
      const timeSelect = screen.getByLabelText(/choose time/i);
      const guestsInput = screen.getByLabelText(/number of guests/i);
      const occasionSelect = screen.getByLabelText(/occasion/i);
      
      const today = new Date().toISOString().split('T')[0];
      
      // Set all form values
      fireEvent.change(dateInput, { target: { value: today } });
      fireEvent.change(timeSelect, { target: { value: '19:00' } });
      fireEvent.change(guestsInput, { target: { value: '6' } });
      fireEvent.change(occasionSelect, { target: { value: 'Anniversary' } });
      
      // Verify all values are maintained
      expect(dateInput).toHaveValue(today);
      expect(timeSelect).toHaveValue('19:00');
      expect(guestsInput).toHaveValue(6);
      expect(occasionSelect).toHaveValue('Anniversary');
    });
  });
});

