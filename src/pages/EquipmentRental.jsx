/**
 * Equipment Rental Page - Lists all available equipment for rent
 */
import React, { useState, useEffect } from 'react';
import { mockAPI } from '../utils/mockData';
import EquipmentCard from '../components/EquipmentCard';

const EquipmentRental = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await mockAPI.getEquipment();
      
      // Load equipment from localStorage and merge with mock data
      const savedEquipment = JSON.parse(localStorage.getItem('WorkHiveEquipment') || '[]');
      const allEquipment = [...data, ...savedEquipment];
      
      setEquipment(allEquipment);
      setLoading(false);
    };

    loadData();
  }, []);

  const categories = ['all', 'Construction', 'Cleaning', 'Maintenance'];
  const filteredEquipment = filter === 'all' 
    ? equipment 
    : equipment.filter(item => item.category === filter);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-graphite mb-2">Equipment Rental</h1>
        <p className="text-gray-600">
          Rent professional equipment for your construction, cleaning, and maintenance projects.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              filter === category
                ? 'bg-primary text-white'
                : 'bg-white text-graphite border-2 border-gray-200 hover:border-primary'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      {filteredEquipment.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600">No equipment available in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEquipment.map((item) => (
            <EquipmentCard key={item.id} equipment={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default EquipmentRental;
