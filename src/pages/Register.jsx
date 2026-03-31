/**
 * User Registration Form - Complete registration with all required fields
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { scrollToTop } from '../utils/scrollUtils';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    contactNumber: '',
    alternateNumber: '',
    occupation: '',
    specialization: '',
    selfRating: '',
    expectedSalary: '',
    minimumExpectation: '',
    permanentEmployee: false,
    partTimeJob: false,
    partTimeHours: '',
    password: '',
    confirmPassword: '',
  });
  const [showHelp, setShowHelp] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate username based on name and registration number
  const generateUsername = (name, regNumber) => {
    const nameParts = name.toLowerCase().replace(/\s+/g, '').split('');
    const namePrefix = nameParts.slice(0, 4).join('');
    const numberSuffix = regNumber.slice(-4);
    return `${namePrefix}${numberSuffix}`;
  };

  // Generate registration number
  const generateRegistrationNumber = () => {
    const storedCount = localStorage.getItem('registrationCount') || '0';
    const count = parseInt(storedCount) + 1;
    const newNumber = `2RM202600JB${count.toString().padStart(4, '0')}`;
    localStorage.setItem('registrationCount', count.toString());
    return newNumber;
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age || formData.age < 18 || formData.age > 100) newErrors.age = 'Valid age (18-100) is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.contactNumber.trim() || !/^\d{10}$/.test(formData.contactNumber)) newErrors.contactNumber = 'Valid 10-digit contact number is required';
    if (formData.alternateNumber && !/^\d{10}$/.test(formData.alternateNumber)) newErrors.alternateNumber = 'Valid 10-digit alternate number is required';
    if (!formData.occupation.trim()) newErrors.occupation = 'Occupation is required';
    if (!formData.specialization.trim()) newErrors.specialization = 'Specialization is required';
    if (!formData.selfRating || formData.selfRating < 1 || formData.selfRating > 10) newErrors.selfRating = 'Rating between 1-10 is required';
    if (!formData.expectedSalary || formData.expectedSalary <= 0) newErrors.expectedSalary = 'Expected salary is required';
    if (!formData.minimumExpectation || formData.minimumExpectation <= 0) newErrors.minimumExpectation = 'Minimum expectation is required';
    if (formData.partTimeJob && !formData.partTimeHours.trim()) newErrors.partTimeHours = 'Part-time hours are required when part-time job is selected';
    
    // Password validation
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) newErrors.password = 'Password must contain uppercase, lowercase, and number';
    
    if (!formData.confirmPassword.trim()) newErrors.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Generate registration number
      const regNumber = generateRegistrationNumber();
      setRegistrationNumber(regNumber);
      
      // Generate username
      const username = generateUsername(formData.name, regNumber);
      
      // Store registration data
      const registrationData = {
        ...formData,
        registrationNumber: regNumber,
        username: username,
        registrationDate: new Date().toISOString()
      };
      
      // Get existing registrations or initialize empty array
      const existingRegistrations = JSON.parse(localStorage.getItem('userRegistrations') || '[]');
      existingRegistrations.push(registrationData);
      localStorage.setItem('userRegistrations', JSON.stringify(existingRegistrations));
      
      // Show success popup
      setShowPopup(true);
      
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePopupClose = () => {
    setShowPopup(false);
    navigate('/login');
  };

  const handleHelpClick = () => {
    setShowHelp(true);
  };

  const handleHelpClose = () => {
    setShowHelp(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <h1 
              className="text-5xl font-bold mb-2" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textFillColor: "transparent"
              }}
            >
              WorkHive
            </h1>
          </div>
          <h2 className="text-5xl font-bold text-graphite mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>Join WorkHive</h2>
          <p className="text-gray-600 text-lg">Register to become part of our professional network</p>
        </div>

        {/* Translation Button */}
        <div className="flex justify-end mb-6">
          <Button
            variant="outline"
            onClick={() => alert('Malayalam translation coming soon!')}
            className="text-sm bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-primary-400 hover:border-primary-600 px-6 py-3 font-semibold shadow-md"
          >
            🌐 English / മലയാളം (Malayalam)
          </Button>
        </div>

        {/* Help Button */}
        <div className="flex justify-end mb-4">
          <Button
            variant="secondary"
            onClick={handleHelpClick}
            className="text-sm"
          >
            💬 Need Help? Click here for assistance
          </Button>
        </div>

        {/* Employee Benefits Banner */}
        <Card className="mb-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl">
          <div className="text-center py-8 px-4">
            <div className="text-5xl mb-4">🛡️</div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Employee Benefits
            </h2>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Join WorkHive and enjoy comprehensive benefits designed for your security and well-being
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                <span className="text-2xl mr-2">🏥</span>
                <div className="text-left">
                  <p className="font-semibold">ESI</p>
                  <p className="text-xs text-white/80">Employee State Insurance</p>
                </div>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                <span className="text-2xl mr-2">💰</span>
                <div className="text-left">
                  <p className="font-semibold">PF</p>
                  <p className="text-xs text-white/80">Provident Fund</p>
                </div>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                <span className="text-2xl mr-2">❤️</span>
                <div className="text-left">
                  <p className="font-semibold">Health Insurance</p>
                  <p className="text-xs text-white/80">Medical Coverage</p>
                </div>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                <span className="text-2xl mr-2">🌟</span>
                <div className="text-left">
                  <p className="font-semibold">Life Insurance</p>
                  <p className="text-xs text-white/80">Family Protection</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Registration Form */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                  required
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Age */}
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                  Age *
                </label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.age ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your age"
                  min="18"
                  max="100"
                  required
                />
                {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
              </div>

              {/* Username (Auto-generated) */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username *
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.name ? generateUsername(formData.name, registrationNumber || '0000') : ''}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                  placeholder="Username will be auto-generated"
                />
                <p className="text-xs text-gray-500 mt-1">Username will be auto-generated based on your name</p>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your email address"
                  required
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Contact Number */}
              <div>
                <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Number *
                </label>
                <input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  value={formData.contactNumber}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.contactNumber ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter 10-digit contact number"
                  maxLength="10"
                  required
                />
                {errors.contactNumber && <p className="text-red-500 text-sm mt-1">{errors.contactNumber}</p>}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Create your password"
                  required
                />
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                <p className="text-xs text-gray-500 mt-1">Password must contain uppercase, lowercase, and number (min 6 chars)</p>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password *
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Confirm your password"
                  required
                />
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              {/* Alternate Number */}
              <div>
                <label htmlFor="alternateNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Alternate Number
                </label>
                <input
                  id="alternateNumber"
                  name="alternateNumber"
                  type="tel"
                  value={formData.alternateNumber}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.alternateNumber ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter alternate contact number"
                  maxLength="10"
                />
                {errors.alternateNumber && <p className="text-red-500 text-sm mt-1">{errors.alternateNumber}</p>}
              </div>

              {/* Occupation */}
              <div>
                <label htmlFor="occupation" className="block text-sm font-medium text-gray-700 mb-2">
                  Occupation *
                </label>
                <input
                  id="occupation"
                  name="occupation"
                  type="text"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.occupation ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your occupation"
                  required
                />
                {errors.occupation && <p className="text-red-500 text-sm mt-1">{errors.occupation}</p>}
              </div>

              {/* Specialization */}
              <div>
                <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-2">
                  How specialized are you in the field? *
                </label>
                <textarea
                  id="specialization"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.specialization ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Describe your specialization and expertise"
                  rows="3"
                  required
                />
                {errors.specialization && <p className="text-red-500 text-sm mt-1">{errors.specialization}</p>}
              </div>

              {/* Self Rating */}
              <div>
                <label htmlFor="selfRating" className="block text-sm font-medium text-gray-700 mb-2">
                  Rate yourself out of 10 *
                </label>
                <input
                  id="selfRating"
                  name="selfRating"
                  type="number"
                  value={formData.selfRating}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.selfRating ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Rate your skills (1-10)"
                  min="1"
                  max="10"
                  required
                />
                {errors.selfRating && <p className="text-red-500 text-sm mt-1">{errors.selfRating}</p>}
              </div>

              {/* Expected Salary */}
              <div>
                <label htmlFor="expectedSalary" className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Salary *
                </label>
                <input
                  id="expectedSalary"
                  name="expectedSalary"
                  type="number"
                  value={formData.expectedSalary}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.expectedSalary ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter expected salary"
                  min="0"
                  required
                />
                {errors.expectedSalary && <p className="text-red-500 text-sm mt-1">{errors.expectedSalary}</p>}
              </div>

              {/* Minimum Expectation */}
              <div>
                <label htmlFor="minimumExpectation" className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Expectation *
                </label>
                <input
                  id="minimumExpectation"
                  name="minimumExpectation"
                  type="number"
                  value={formData.minimumExpectation}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                    errors.minimumExpectation ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter minimum salary expectation"
                  min="0"
                  required
                />
                {errors.minimumExpectation && <p className="text-red-500 text-sm mt-1">{errors.minimumExpectation}</p>}
              </div>
            </div>

            {/* Employment Type */}
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  id="permanentEmployee"
                  name="permanentEmployee"
                  type="checkbox"
                  checked={formData.permanentEmployee}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="permanentEmployee" className="ml-2 text-sm font-medium text-gray-700">
                  Willing to join WorkHive as a permanent employee
                </label>
              </div>

              <div className="flex items-center">
                <input
                  id="partTimeJob"
                  name="partTimeJob"
                  type="checkbox"
                  checked={formData.partTimeJob}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="partTimeJob" className="ml-2 text-sm font-medium text-gray-700">
                  Part-time job
                </label>
              </div>

              {formData.partTimeJob && (
                <div>
                  <label htmlFor="partTimeHours" className="block text-sm font-medium text-gray-700 mb-2">
                    Specify part-time hours *
                  </label>
                  <input
                    id="partTimeHours"
                    name="partTimeHours"
                    type="text"
                    value={formData.partTimeHours}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all ${
                      errors.partTimeHours ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., Weekdays 6PM-9PM, Weekends full day"
                    required={formData.partTimeJob}
                  />
                  {errors.partTimeHours && <p className="text-red-500 text-sm mt-1">{errors.partTimeHours}</p>}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <Button
                type="submit"
                variant="primary"
                className="px-8 py-3 text-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Registration'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Help Modal */}
        {showHelp && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <h3 className="text-xl font-bold mb-4">Need Help with Registration?</h3>
              <p className="text-gray-600 mb-6">
                Our executive will assist you with the registration process. Please provide your contact number and we'll call you back shortly.
              </p>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Contact Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  placeholder="Enter your contact number"
                />
              </div>
              <div className="flex gap-3">
                <Button
                  variant="primary"
                  onClick={() => {
                    alert('Our executive will contact you soon!');
                    handleHelpClose();
                  }}
                  className="flex-1"
                >
                  Request Call Back
                </Button>
                <Button
                  variant="outline"
                  onClick={handleHelpClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Success Popup */}
        {showPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Registration Successful!</h3>
                <p className="text-gray-600 mb-4">
                  Your registration has been submitted successfully.
                </p>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-600">Registration Number</p>
                  <p className="text-xl font-bold text-primary-600">{registrationNumber}</p>
                </div>
                <p className="text-sm text-gray-600">
                  Please save this registration number for future reference.
                </p>
              </div>
              <Button
                variant="primary"
                onClick={handlePopupClose}
                className="w-full"
              >
                Go to Login
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
