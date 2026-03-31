/**
 * Cart Page - Displays cart items and allows quantity updates
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { scrollToTop } from '../utils/scrollUtils';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartItemCount } = useCart();
  const navigate = useNavigate();

  if (cartItemCount === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-graphite mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">
            Add some equipment to your cart to get started.
          </p>
          <Button variant="primary" onClick={() => {
            navigate('/equipment');
            scrollToTop();
          }}>
            Browse Equipment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-graphite mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="text-6xl">{item.image}</div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-graphite mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-2">{item.category}</p>
                  <p className="text-lg font-semibold text-primary mb-4">
                    ₹{item.price}/day
                  </p>

                  <div className="flex items-center gap-4">
                    <label className="text-gray-600">Quantity:</label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded border-2 border-gray-300 hover:border-primary flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded border-2 border-gray-300 hover:border-primary flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-700 ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-graphite">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card>
            <h2 className="text-xl font-bold mb-4 text-graphite">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-semibold">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Items:</span>
                <span className="font-semibold">{cartItemCount}</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <Button
              variant="primary"
              className="w-full mb-3"
              onClick={() => {
                navigate('/checkout');
                scrollToTop();
              }}
            >
              Proceed to Checkout
            </Button>
            
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                navigate('/equipment');
                scrollToTop();
              }}
            >
              Continue Shopping
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;
