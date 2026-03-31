/**
 * Confirmation Page - Shows booking/payment confirmation
 */
import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { type, data, bookingId, transactionId } = location.state || {};

  if (!location.state) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xl text-gray-600 mb-4">No confirmation data found.</p>
          <Link to="/" onClick={scrollToTop} className="text-primary">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-4xl font-bold text-graphite mb-2">
              {type === 'booking' ? 'Booking Confirmed!' : 'Payment Successful!'}
            </h1>
            <p className="text-gray-600">
              {type === 'booking'
                ? 'Your booking has been confirmed. We will send you a confirmation email shortly.'
                : 'Your payment has been processed successfully. Your equipment will be delivered soon.'}
            </p>
          </div>

          {/* Booking Details */}
          {type === 'booking' && data && (
            <div className="bg-lightBg rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold mb-4 text-graphite">Booking Details</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Booking ID:</span>
                  <span className="font-semibold">{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Worker:</span>
                  <span className="font-semibold">{data.workerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">{data.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-semibold">{data.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Requirements:</span>
                  <span className="font-semibold text-right max-w-xs">{data.requirements}</span>
                </div>
                <div className="flex justify-between border-t border-gray-300 pt-2 mt-2">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-bold text-primary">₹{data.price}</span>
                </div>
              </div>
            </div>
          )}

          {/* Payment Details */}
          {type === 'equipment' && data && (
            <div className="bg-lightBg rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold mb-4 text-graphite">Order Details</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-semibold">{transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Customer:</span>
                  <span className="font-semibold">{data.customer.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-semibold">{data.customer.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Address:</span>
                  <span className="font-semibold text-right max-w-xs">{data.customer.address}</span>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Items:</h3>
                  {data.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm mb-1">
                      <span>{item.name} × {item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between border-t border-gray-300 pt-2 mt-2">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-bold text-primary">₹{data.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" onClick={() => {
              navigate('/');
              scrollToTop();
            }}>
              Back to Home
            </Button>
            {type === 'booking' ? (
              <Button variant="secondary" onClick={() => {
                navigate('/equipment');
                scrollToTop();
              }}>
                Browse Equipment
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => {
                navigate('/');
                scrollToTop();
              }}>
                Book a Worker
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Confirmation;
