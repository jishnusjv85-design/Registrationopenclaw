/**
 * Cart Context - Manages shopping cart state for equipment rentals
 */
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('bWorkHiveCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bWorkHiveCart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add equipment to cart
  const addToCart = (equipment, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === equipment.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === equipment.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prevItems, { ...equipment, quantity }];
    });
  };

  // Remove equipment from cart
  const removeFromCart = (equipmentId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== equipmentId));
  };

  // Update equipment quantity in cart
  const updateQuantity = (equipmentId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(equipmentId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === equipmentId ? { ...item, quantity } : item
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('bWorkHiveCart');
  };

  // Add booking to bookings list
  const addBooking = (booking) => {
    setBookings(prev => [...prev, booking]);
  };

  // Calculate cart total
  const cartTotal = cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  // Get cart item count
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cartItems,
    bookings,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    addBooking,
    cartTotal,
    cartItemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
