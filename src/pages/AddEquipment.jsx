/**
 * Add Equipment Page - Form to add new equipment
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const AddEquipment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    image: '🔩',
    description: '',
    available: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const equipmentCategories = ['Construction', 'Cleaning', 'Maintenance'];

  const equipmentImages = [
    { value: '🔩', label: 'Tools' },
    { value: '💧', label: 'Water Equipment' },
    { value: '🪜', label: 'Ladder' },
    { value: '🔨', label: 'Hammer/Tools' },
    { value: '🧹', label: 'Cleaning' },
    { value: '🎨', label: 'Painting' },
    { value: '⚡', label: 'Electrical' },
    { value: '🏗️', label: 'Construction' },
    { value: '🔧', label: 'Wrench' },
    { value: '🛠️', label: 'Toolbox' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Equipment name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.price.trim()) newErrors.price = 'Price is required';
    else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be a valid positive number';
    }
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.available.trim()) newErrors.available = 'Available quantity is required';
    else if (isNaN(formData.available) || parseInt(formData.available) < 0) {
      newErrors.available = 'Available quantity must be a valid non-negative number';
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
      // Get existing equipment from localStorage or use empty array
      const existingEquipment = JSON.parse(localStorage.getItem('bWorkHiveEquipment') || '[]');
      
      // Create new equipment object
      const newEquipment = {
        id: Date.now(), // Simple ID generation
        name: formData.name.trim(),
        category: formData.category,
        price: parseInt(formData.price),
        image: formData.image,
        description: formData.description.trim(),
        available: parseInt(formData.available),
        dailyRate: true,
      };

      // Add to localStorage
      existingEquipment.push(newEquipment);
      localStorage.setItem('bWorkHiveEquipment', JSON.stringify(existingEquipment));

      // Show success message and redirect
      alert('Equipment added successfully!');
      navigate('/admin');
      scrollToTop();
    } catch (error) {
      console.error('Error adding equipment:', error);
      alert('Failed to add equipment. Please try again.');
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
          <h1 className="text-4xl font-bold text-graphite-900 mb-2">Add New Equipment</h1>
          <p className="text-gray-600">Fill in the details to add new equipment for rental.</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Equipment Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Equipment Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`${errors.name ? 'error' : ''}`}
                placeholder="e.g., Power Drill Set, Pressure Washer"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Category and Image in a row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                className={`${errors.category ? 'error' : ''}`}
                >
                  <option value="">Select a category</option>
                  {equipmentCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && <p className="text-red-600 text-sm mt-1">{errors.category}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Equipment Icon
                </label>
                <select
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className=""
                >
                  {equipmentImages.map((img) => (
                    <option key={img.value} value={img.value}>
                      {img.value} {img.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price and Available Quantity in a row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Daily Rental Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                className={`${errors.price ? 'error' : ''}`}
                  placeholder="e.g., 2000"
                />
                {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Available Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="available"
                  value={formData.available}
                  onChange={handleChange}
                  min="0"
                className={`${errors.available ? 'error' : ''}`}
                  placeholder="e.g., 5"
                />
                {errors.available && <p className="text-red-600 text-sm mt-1">{errors.available}</p>}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className={`${errors.description ? 'error' : ''}`}
                placeholder="Describe the equipment, its features, and use cases..."
              />
              {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                variant="primary"
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? 'Adding Equipment...' : 'Add Equipment'}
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

export default AddEquipment;
