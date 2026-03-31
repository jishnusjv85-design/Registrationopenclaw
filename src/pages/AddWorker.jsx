/**
 * Add Worker Page - Form to add a new worker
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../utils/mockData';
import Card from '../components/Card';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const AddWorker = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    categoryId: '',
    price: '',
    image: '👨‍🔧',
    skills: '',
    bio: '',
    location: '',
    available: true,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const workerImages = [
    { value: '👨‍🔧', label: 'Plumber/Electrician' },
    { value: '👩‍🔧', label: 'Female Technician' },
    { value: '👨‍🔨', label: 'Carpenter' },
    { value: '👩‍🎨', label: 'Painter' },
    { value: '👩‍💼', label: 'Professional' },
    { value: '👨‍💼', label: 'Business Professional' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCategoryChange = (e) => {
    const categoryId = parseInt(e.target.value);
    const selectedCategory = categories.find(c => c.id === categoryId);
    setFormData(prev => ({
      ...prev,
      categoryId: categoryId,
      category: selectedCategory ? selectedCategory.name : '',
    }));
    if (errors.categoryId) {
      setErrors(prev => ({ ...prev, categoryId: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.categoryId) newErrors.categoryId = 'Category is required';
    if (!formData.price.trim()) newErrors.price = 'Price is required';
    else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be a valid positive number';
    }
    if (!formData.skills.trim()) newErrors.skills = 'Skills are required';
    if (!formData.bio.trim()) newErrors.bio = 'Bio is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    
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
      // Get existing workers from localStorage or use empty array
      const existingWorkers = JSON.parse(localStorage.getItem('bWorkHiveWorkers') || '[]');
      
      // Create new worker object
      const newWorker = {
        id: Date.now(), // Simple ID generation
        name: formData.name.trim(),
        category: formData.category,
        categoryId: parseInt(formData.categoryId),
        rating: 0, // New workers start with no rating
        reviews: 0,
        price: parseInt(formData.price),
        image: formData.image,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        bio: formData.bio.trim(),
        location: formData.location.trim(),
        available: formData.available,
      };

      // Add to localStorage
      existingWorkers.push(newWorker);
      localStorage.setItem('bWorkHiveWorkers', JSON.stringify(existingWorkers));

      // Show success message and redirect
      alert('Worker added successfully!');
      navigate('/admin');
      scrollToTop();
    } catch (error) {
      console.error('Error adding worker:', error);
      alert('Failed to add worker. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
            <button
              onClick={() => {
                navigate('/admin');
                scrollToTop();
              }}
              className="text-primary-600 hover:text-primary-700 mb-4 flex items-center space-x-2"
            >
            <span>←</span>
            <span>Back to Admin Dashboard</span>
          </button>
          <h1 className="text-4xl font-bold text-graphite-900 mb-2">Add New Worker</h1>
          <p className="text-gray-600">Fill in the details to add a new worker to the platform.</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`${errors.name ? 'error' : ''}`}
                placeholder="Enter worker's full name"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Category */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Service Category <span className="text-red-500">*</span>
              </label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleCategoryChange}
                className={`${errors.categoryId ? 'error' : ''}`}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && <p className="text-red-600 text-sm mt-1">{errors.categoryId}</p>}
            </div>

            {/* Price and Image in a row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Hourly Rate (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                className={`${errors.price ? 'error' : ''}`}
                  placeholder="e.g., 400"
                />
                {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Worker Icon
                </label>
                <select
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className=""
                >
                  {workerImages.map((img) => (
                    <option key={img.value} value={img.value}>
                      {img.value} {img.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Skills <span className="text-red-500">*</span>
                <span className="text-sm font-normal text-gray-500 ml-2">(comma-separated)</span>
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                className={`${errors.skills ? 'error' : ''}`}
                placeholder="e.g., Pipe Repair, Leak Fixing, Installation"
              />
              {errors.skills && <p className="text-red-600 text-sm mt-1">{errors.skills}</p>}
              <p className="text-sm text-gray-500 mt-1">Separate multiple skills with commas</p>
            </div>

            {/* Location */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`${errors.location ? 'error' : ''}`}
                placeholder="e.g., Downtown, Midtown, Citywide"
              />
              {errors.location && <p className="text-red-600 text-sm mt-1">{errors.location}</p>}
            </div>

            {/* Bio */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Bio/Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                className={`${errors.bio ? 'error' : ''}`}
                placeholder="Describe the worker's experience and expertise..."
              />
              {errors.bio && <p className="text-red-600 text-sm mt-1">{errors.bio}</p>}
            </div>

            {/* Availability */}
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="available"
                  checked={formData.available}
                  onChange={(e) => setFormData(prev => ({ ...prev, available: e.target.checked }))}
                  className=""
                />
                <span className="text-gray-700 font-semibold">Available for booking</span>
              </label>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                variant="primary"
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? 'Adding Worker...' : 'Add Worker'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  navigate('/admin');
                  scrollToTop();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default AddWorker;
