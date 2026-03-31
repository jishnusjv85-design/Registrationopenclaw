/**
 * About Page - Information about WorkHive
 */
import React from 'react';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About WorkHive</h1>
          <p className="text-2xl font-light">Hire Smart, Work Fast</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <h2 className="text-3xl font-bold mb-6 text-graphite">Our Mission</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                WorkHive is a service marketplace designed to connect customers with skilled 
                professionals and provide access to quality equipment for construction, cleaning, 
                and maintenance projects.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We believe in making it easy to find the right help at the right time, with 
                transparent pricing, verified professionals, and a seamless booking experience.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-lightBg">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-graphite">
            What We Offer
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <div className="text-center">
                <div className="text-5xl mb-4">👷</div>
                <h3 className="text-xl font-bold mb-3 text-graphite">Skilled Workers</h3>
                <p className="text-gray-600">
                  Browse verified professionals across multiple categories including plumbing, 
                  electrical work, carpentry, painting, cleaning, and HVAC services.
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-5xl mb-4">🔧</div>
                <h3 className="text-xl font-bold mb-3 text-graphite">Equipment Rental</h3>
                <p className="text-gray-600">
                  Rent professional-grade equipment for your projects. From power tools to 
                  heavy machinery, we have what you need.
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-5xl mb-4">📅</div>
                <h3 className="text-xl font-bold mb-3 text-graphite">Easy Booking</h3>
                <p className="text-gray-600">
                  Check real-time availability and book time slots that work for you. 
                  Simple, fast, and convenient.
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="text-xl font-bold mb-3 text-graphite">Verified Reviews</h3>
                <p className="text-gray-600">
                  Read authentic reviews from previous customers to make informed decisions 
                  about who to hire.
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-5xl mb-4">💳</div>
                <h3 className="text-xl font-bold mb-3 text-graphite">Secure Payments</h3>
                <p className="text-gray-600">
                  Pay safely online with our secure payment system. Multiple payment options 
                  available for your convenience.
                </p>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-xl font-bold mb-3 text-graphite">Fast Service</h3>
                <p className="text-gray-600">
                  Get things done quickly. Our platform is designed for speed and efficiency, 
                  from booking to completion.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-graphite">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Join thousands of satisfied customers who trust WorkHive for their service needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" onClick={scrollToTop}>
              <Button variant="primary">Browse Services</Button>
            </Link>
            <Link to="/contact" onClick={scrollToTop}>
              <Button variant="secondary">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
