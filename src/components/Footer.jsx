/**
 * Footer Component - Site footer with links and information
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { scrollToTop } from '../utils/scrollUtils';

const Footer = () => {
  return (
    <footer className="bg-graphite-900 text-white mt-auto border-t border-graphite-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo-icon-only.svg" 
                alt="WorkHive Logo Icon" 
                className="h-10 w-auto"
              />
              <h3 className="text-xl font-light text-white" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.5px' }}>
                WorkHive
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Hire Smart, Work Fast
            </p>
            <p className="text-gray-400 text-sm">
              Your trusted marketplace for skilled workers and equipment rental. Join our professional network today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link to="/" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/register" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Register as Employee
                </Link>
              </li>
              <li>
                <Link to="/login" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h4 className="font-semibold mb-4">Service Categories</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Construction & Civil Works</li>
              <li>Interior Design & Architecture</li>
              <li>Retail & Store Operations</li>
              <li>IT & Digital Services</li>
              <li>Marketing & Sales</li>
              <li>Logistics & Transportation</li>
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h4 className="font-semibold mb-4">More Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Healthcare & Medical</li>
              <li>Education & Training</li>
              <li>Hospitality & Food Services</li>
              <li>Admin & Office Support</li>
              <li>Domestic & Personal Services</li>
              <li>Creative & Media</li>
            </ul>
          </div>

          {/* Employee Benefits & Contact */}
          <div>
            <h4 className="font-semibold mb-4">Employee Benefits</h4>
            <ul className="space-y-2 text-sm text-gray-400 mb-6">
              <li className="flex items-center">
                <span className="mr-2">🏥</span> ESI Coverage
              </li>
              <li className="flex items-center">
                <span className="mr-2">💰</span> Provident Fund (PF)
              </li>
              <li className="flex items-center">
                <span className="mr-2">❤️</span> Health Insurance
              </li>
              <li className="flex items-center">
                <span className="mr-2">🌟</span> Life Insurance
              </li>
            </ul>
            
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 info@bookbee.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Service St, City, State</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-graphite-800 mt-10 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 WorkHive. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
