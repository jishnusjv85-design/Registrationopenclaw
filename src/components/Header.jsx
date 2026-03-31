/**
 * Header Component - Navigation bar with logo and menu
 */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { scrollToTop } from '../utils/scrollUtils';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItemCount } = useCart();
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    scrollToTop();
  };

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={scrollToTop} className="flex items-center space-x-3 group">
            <img 
              src="/logo.png" 
              alt="WorkHive" 
              className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
            />
            <div>
              <h1 className="text-2xl font-bold text-graphite-800 group-hover:text-graphite-900 transition-colors" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.5px' }}>
                WorkHive
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" onClick={scrollToTop} className="text-graphite-700 hover:text-primary-600 transition-colors font-medium text-sm">
              Home
            </Link>
            <Link to="/services" onClick={scrollToTop} className="text-graphite-700 hover:text-primary-600 transition-colors font-medium text-sm">
              Services
            </Link>
            <Link to="/about" onClick={scrollToTop} className="text-graphite-700 hover:text-primary-600 transition-colors font-medium text-sm">
              About
            </Link>
            <Link to="/contact" onClick={scrollToTop} className="text-graphite-700 hover:text-primary-600 transition-colors font-medium text-sm">
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/employer-dashboard" onClick={scrollToTop} className="text-graphite-700 hover:text-primary-600 transition-colors font-medium text-sm">
                  Dashboard
                </Link>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">👤 {user?.username || 'User'}</span>
                  <button
                    onClick={handleLogout}
                    className="text-graphite-700 hover:text-red-600 transition-colors font-medium text-sm"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link 
                to="/login" 
                onClick={scrollToTop}
                className="text-graphite-700 hover:text-primary-600 transition-colors font-medium text-sm"
              >
                Login
              </Link>
            )}
            
            {/* Cart Icon */}
            <button
              onClick={() => {
                navigate('/cart');
                scrollToTop();
              }}
              className="relative p-2.5 rounded-xl text-graphite-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300"
            >
              <span className="text-xl">🛒</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md">
                  {cartItemCount}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-graphite"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="text-2xl">{isMenuOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 space-y-2 pb-4">
            <Link
              to="/"
              className="block py-2 text-graphite hover:text-primary"
              onClick={() => {
                setIsMenuOpen(false);
                scrollToTop();
              }}
            >
              Home
            </Link>
            <Link
              to="/services"
              className="block py-2 text-graphite hover:text-primary"
              onClick={() => {
                setIsMenuOpen(false);
                scrollToTop();
              }}
            >
              Services
            </Link>
            <Link
              to="/about"
              className="block py-2 text-graphite hover:text-primary"
              onClick={() => {
                setIsMenuOpen(false);
                scrollToTop();
              }}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block py-2 text-graphite hover:text-primary"
              onClick={() => {
                setIsMenuOpen(false);
                scrollToTop();
              }}
            >
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/employer-dashboard"
                  className="block py-2 text-graphite hover:text-primary"
                  onClick={() => {
                    setIsMenuOpen(false);
                    scrollToTop();
                  }}
                >
                  Dashboard
                </Link>
                <div className="py-2 text-graphite">
                  <span className="text-sm">👤 {user?.username || 'User'}</span>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block py-2 text-graphite hover:text-red-600 w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="block py-2 text-graphite hover:text-primary"
                onClick={() => {
                  setIsMenuOpen(false);
                  scrollToTop();
                }}
              >
                Login
              </Link>
            )}
            <button
              onClick={() => {
                navigate('/cart');
                setIsMenuOpen(false);
                scrollToTop();
              }}
              className="block py-2 text-graphite hover:text-primary w-full text-left"
            >
              Cart ({cartItemCount})
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
