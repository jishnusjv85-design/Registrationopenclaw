/**
 * Home Page - Modern hero banner with images and service categories
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { serviceCategories } from '../utils/mockData';
import Card from '../components/Card';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const Home = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80',
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80'
  ];

  // Rotate hero images every 3 minutes (180 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => 
        prevIndex === 0 ? 1 : 0
      );
    }, 180000); // 3 minutes in milliseconds

    return () => clearInterval(interval);
  }, []);

  const handleCategoryClick = (categoryId) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Banner with Background Image */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Images with Crossfade */}
        {heroImages.map((image, index) => (
          <div 
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentHeroIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image})`,
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
        
        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center py-20">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6 flex flex-col items-center">
              <img 
                src="/logo-icon-only.svg" 
                alt="WorkHive Logo Icon" 
                className="h-20 md:h-28 w-auto mb-4"
              />
              <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white leading-tight" style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '1px' }}>
                WorkHive
              </h1>
              <p className="text-xl md:text-2xl font-bold text-white/95" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Hire Smart, Work Fast
              </p>
            </div>
            <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-white/90 leading-relaxed">
              Connect with skilled professionals and rent premium equipment for all your 
              construction, cleaning, and maintenance needs. Quality service, delivered fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login" onClick={scrollToTop}>
                <Button variant="primary">
                  Login
                </Button>
              </Link>
              <Link to="/equipment" onClick={scrollToTop}>
                <Button variant="outline">
                  Browse Equipment
                </Button>
              </Link>
              <Link to="/category/1" onClick={scrollToTop}>
                <Button variant="outline">
                  Find Workers
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white/80" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Service Categories with Main & Sub Categories */}
      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-graphite-900">
              Browse by Service Category
            </h2>
            <p className="text-lg text-graphite-600 max-w-3xl mx-auto">
              Find the right professional for your project. Explore our comprehensive categories with skilled workers across multiple industries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {serviceCategories.map((category) => (
              <div 
                key={category.id} 
                className="group"
              >
                <Card 
                  className={`card-hover overflow-hidden transition-all duration-300 ${
                    expandedCategory === category.id ? 'ring-2 ring-primary-500' : ''
                  }`}
                >
                  {/* Main Category Header with Image */}
                  <div 
                    className="relative cursor-pointer"
                    onClick={() => handleCategoryClick(category.id)}
                  >
                    {/* Image with overlay */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                      
                      {/* Icon badge */}
                      <div className="absolute top-4 right-4 text-3xl bg-white/90 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                        {category.icon}
                      </div>
                      
                      {/* Chevron */}
                      <div className={`absolute bottom-4 right-4 text-white transition-transform duration-300 ${expandedCategory === category.id ? 'rotate-180' : ''}`}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      
                      {/* Title and description overlay on image */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">
                          {category.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                  
                  {/* Subcategories count */}
                  <div className="px-4 py-3 border-b border-gray-100 bg-white">
                    <div className="text-xs text-primary-600 font-medium">
                      {category.subcategories.length} subcategories
                    </div>
                  </div>
                  
                  {/* Subcategories - Expandable */}
                  <div className={`overflow-hidden transition-all duration-300 ${
                    expandedCategory === category.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="border-t border-gray-100 bg-gray-50/50 p-4">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Available Roles
                      </h4>
                      <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
                        {category.subcategories.map((sub, idx) => (
                          <Link 
                            key={idx} 
                            to={`/category/${category.id}/sub/${idx}`}
                            onClick={scrollToTop}
                            className="flex items-center p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all duration-200 group/item"
                          >
                            <span className="w-2 h-2 bg-primary-400 rounded-full mr-3 group-hover/item:bg-primary-600 transition-colors"></span>
                            <span className="text-sm text-graphite-700 group-hover/item:text-primary-700 transition-colors">
                              {sub}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Modern Design */}
      <section className="section-padding bg-gradient-to-b from-graphite-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-graphite-900">
              Why Choose WorkHive?
            </h2>
            <p className="text-lg text-graphite-600 max-w-2xl mx-auto">
              Experience the difference with our modern platform designed for your convenience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="text-center p-8 rounded-2xl bg-white shadow-soft hover:shadow-medium transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-100 mb-6">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-graphite-900">Fast Booking</h3>
              <p className="text-graphite-600 leading-relaxed">
                Book workers and equipment in minutes. Check real-time availability and secure your slot instantly.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-white shadow-soft hover:shadow-medium transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent-100 mb-6">
                <span className="text-4xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-graphite-900">Verified Professionals</h3>
              <p className="text-graphite-600 leading-relaxed">
                All workers are verified and reviewed. Read ratings and reviews before booking.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-white shadow-soft hover:shadow-medium transition-all duration-300">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-100 mb-6">
                <span className="text-4xl">💳</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-graphite-900">Secure Payments</h3>
              <p className="text-graphite-600 leading-relaxed">
                Safe and secure payment processing. Pay online with confidence and peace of mind.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 shadow-soft hover:shadow-medium transition-all duration-300 border-2 border-green-200">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-green-200 mb-6">
                <span className="text-4xl">🛡️</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-green-800">Employee Benefits</h3>
              <p className="text-green-700 leading-relaxed">
                We provide various benefits for employees including ESI, PF, Health Insurance, and Life Insurance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Join thousands of satisfied customers who trust WorkHive for their service needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/category/1">
                <Button variant="secondary" className="bg-white text-primary-600 hover:bg-gray-50 shadow-lg hover:shadow-xl">
                  Browse Workers
                </Button>
              </Link>
              <Link to="/equipment">
                <Button variant="outline">
                  View Equipment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-graphite-900">
              Customer Reviews
            </h2>
            <p className="text-lg text-graphite-600 max-w-2xl mx-auto">
              See what our customers are saying about WorkHive
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Review 1 */}
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👤</div>
                <div>
                  <h4 className="font-bold text-graphite-900">Rahul Sharma</h4>
                  <div className="flex text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Excellent service! Found a skilled plumber within minutes. The worker was professional and completed the job perfectly. Highly recommend WorkHive!"
              </p>
              <div className="mt-4 text-sm text-gray-500 flex items-center">
                <span className="mr-2">📍</span> Mumbai, India
              </div>
            </Card>

            {/* Review 2 */}
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👤</div>
                <div>
                  <h4 className="font-bold text-graphite-900">Priya Patel</h4>
                  <div className="flex text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Great platform for finding reliable workers. I've used WorkHive multiple times for home repairs and cleaning services. Always satisfied with the quality!"
              </p>
              <div className="mt-4 text-sm text-gray-500 flex items-center">
                <span className="mr-2">📍</span> Bangalore, India
              </div>
            </Card>

            {/* Review 3 */}
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👤</div>
                <div>
                  <h4 className="font-bold text-graphite-900">Amit Kumar</h4>
                  <div className="flex text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "As a business owner, WorkHive has been a game-changer for finding skilled labor quickly. The verification process gives me confidence in hiring."
              </p>
              <div className="mt-4 text-sm text-gray-500 flex items-center">
                <span className="mr-2">📍</span> Delhi, India
              </div>
            </Card>

            {/* Review 4 */}
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👤</div>
                <div>
                  <h4 className="font-bold text-graphite-900">Sneha Gupta</h4>
                  <div className="flex text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "The equipment rental feature is amazing! Rented construction tools for my renovation project. Everything was in perfect condition and affordable."
              </p>
              <div className="mt-4 text-sm text-gray-500 flex items-center">
                <span className="mr-2">📍</span> Pune, India
              </div>
            </Card>

            {/* Review 5 */}
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👤</div>
                <div>
                  <h4 className="font-bold text-graphite-900">Vikram Singh</h4>
                  <div className="flex text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "WorkHive made my office relocation so easy. Found professional packers and movers at reasonable rates. The workers were punctual and careful with everything."
              </p>
              <div className="mt-4 text-sm text-gray-500 flex items-center">
                <span className="mr-2">📍</span> Hyderabad, India
              </div>
            </Card>

            {/* Review 6 */}
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👤</div>
                <div>
                  <h4 className="font-bold text-graphite-900">Anita Desai</h4>
                  <div className="flex text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Best service marketplace I've used! The workers are verified and skilled. I appreciate the transparent pricing and easy booking process."
              </p>
              <div className="mt-4 text-sm text-gray-500 flex items-center">
                <span className="mr-2">📍</span> Chennai, India
              </div>
            </Card>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-8 bg-gray-50 rounded-2xl px-8 py-4">
              <div className="flex items-center space-x-2">
                <span className="text-3xl">⭐</span>
                <div className="text-left">
                  <p className="font-bold text-graphite-900">4.9/5</p>
                  <p className="text-sm text-gray-600">Average Rating</p>
                </div>
              </div>
              <div className="w-px h-10 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <span className="text-3xl">👥</span>
                <div className="text-left">
                  <p className="font-bold text-graphite-900">10,000+</p>
                  <p className="text-sm text-gray-600">Happy Customers</p>
                </div>
              </div>
              <div className="w-px h-10 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <span className="text-3xl">✅</span>
                <div className="text-left">
                  <p className="font-bold text-graphite-900">Verified</p>
                  <p className="text-sm text-gray-600">Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
