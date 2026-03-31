/**
 * Booking Page - Calendar, time-slot picker, and requirement form
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format, addDays, isSameDay } from 'date-fns';
import { mockAPI } from '../utils/mockData';
import Button from '../components/Button';
import Card from '../components/Card';
import { useCart } from '../context/CartContext';
import { scrollToTop } from '../utils/scrollUtils';

const Booking = () => {
  const { workerId } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useCart();
  
  const [worker, setWorker] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);
  const [requirements, setRequirements] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Generate calendar dates (next 14 days)
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      dates.push(addDays(today, i));
    }
    return dates;
  };

  const dates = generateDates();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const workerData = await mockAPI.getWorkerById(workerId);
      setWorker(workerData);
      setLoading(false);
    };

    loadData();
  }, [workerId]);

  useEffect(() => {
    const loadTimeSlots = async () => {
      if (selectedDate) {
        const slots = await mockAPI.getTimeSlots(workerId, selectedDate);
        setTimeSlots(slots);
        setSelectedTime(null); // Reset selected time when date changes
      }
    };

    loadTimeSlots();
  }, [selectedDate, workerId]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!selectedDate) {
      newErrors.date = 'Please select a date';
    }
    
    if (!selectedTime) {
      newErrors.time = 'Please select a time slot';
    }
    
    if (!requirements.trim()) {
      newErrors.requirements = 'Please describe your requirements';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      const bookingData = {
        workerId: parseInt(workerId),
        workerName: worker.name,
        date: format(selectedDate, 'yyyy-MM-dd'),
        time: selectedTime,
        requirements: requirements,
        price: worker.price,
        status: 'confirmed',
      };

      const result = await mockAPI.submitBooking(bookingData);
      addBooking(result);
      
      // Navigate to confirmation page
      navigate('/confirmation', { 
        state: { 
          bookingId: result.bookingId,
          type: 'booking',
          data: bookingData 
        } 
      });
      scrollToTop();
    } catch (error) {
      console.error('Booking error:', error);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl text-red-600">Worker not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-graphite mb-2">Book {worker.name}</h1>
          <p className="text-gray-600">{worker.category} • ₹{worker.price}/hour</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Date Selection */}
            <Card>
              <h2 className="text-xl font-bold mb-4 text-graphite">Select Date</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {dates.map((date) => {
                  const isSelected = isSameDay(date, selectedDate);
                  const isToday = isSameDay(date, new Date());
                  
                  return (
                    <button
                      key={date.toISOString()}
                      type="button"
                      onClick={() => setSelectedDate(date)}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        isSelected
                          ? 'border-primary bg-primary text-white'
                          : 'border-gray-200 hover:border-primary'
                      } ${isToday ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                    >
                      <div className="text-sm font-semibold">
                        {format(date, 'EEE')}
                      </div>
                      <div className="text-lg font-bold">
                        {format(date, 'd')}
                      </div>
                      <div className="text-xs">
                        {format(date, 'MMM')}
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.date && <p className="text-red-600 text-sm mt-2">{errors.date}</p>}
            </Card>

            {/* Time Slot Selection */}
            <Card>
              <h2 className="text-xl font-bold mb-4 text-graphite">
                Select Time ({format(selectedDate, 'MMM d, yyyy')})
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((slot, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      selectedTime === slot.time
                        ? 'border-primary bg-primary text-white'
                        : slot.available
                        ? 'border-gray-200 hover:border-primary'
                        : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
              {errors.time && <p className="text-red-600 text-sm mt-2">{errors.time}</p>}
            </Card>
          </div>

          {/* Requirements Form */}
          <Card className="mt-6">
            <h2 className="text-xl font-bold mb-4 text-graphite">Service Requirements</h2>
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Describe what you need help with... (e.g., Fix leaking pipe in kitchen, Install new light fixtures, etc.)"
              className={`min-h-[150px] ${errors.requirements ? 'error' : ''}`}
              rows="5"
            />
            {errors.requirements && (
              <p className="text-red-600 text-sm mt-2">{errors.requirements}</p>
            )}
          </Card>

          {/* Booking Summary */}
          <Card className="mt-6">
            <h2 className="text-xl font-bold mb-4 text-graphite">Booking Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Worker:</span>
                <span className="font-semibold">{worker.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-semibold">
                  {selectedDate ? format(selectedDate, 'MMM d, yyyy') : 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time:</span>
                <span className="font-semibold">{selectedTime || 'Not selected'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rate:</span>
                <span className="font-semibold">₹{worker.price}/hour</span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary">₹{worker.price}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Submit Button */}
          <div className="mt-6 flex gap-4">
            <Button
              type="submit"
              variant="primary"
              disabled={submitting}
              className="flex-1"
            >
              {submitting ? 'Processing...' : 'Confirm Booking'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                navigate(-1);
                scrollToTop();
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;
