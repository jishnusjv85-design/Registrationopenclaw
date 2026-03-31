/**
 * Work Categories Page - Shows all worker categories and subcategories
 */
import React, { useState } from 'react';
import { serviceCategories } from '../utils/mockData';

const WorkCategories = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const toggleCategory = (id) => {
    setExpandedCategory(expandedCategory === id ? null : id);
  };

  return (
    <div className="py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-graphite mb-2">Work Categories</h2>
        <p className="text-gray-600">
          Browse through our comprehensive range of skilled professionals available for hire.
          Click on any category to see specific job roles.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceCategories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Category Image */}
            <div className="h-48 overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Category Content */}
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-graphite">{category.name}</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">{category.description}</p>

              {/* Subcategories Count */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-primary-600 font-semibold">
                  {category.subcategories.length} job roles
                </span>
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="text-sm text-gray-500 hover:text-primary font-medium flex items-center"
                >
                  {expandedCategory === category.id ? 'Hide' : 'View All'}
                  <span className="ml-1">{expandedCategory === category.id ? '↑' : '↓'}</span>
                </button>
              </div>

              {/* Expanded Subcategories */}
              {expandedCategory === category.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <ul className="space-y-2">
                    {category.subcategories.map((sub, index) => (
                      <li
                        key={index}
                        className="text-sm text-gray-700 flex items-center space-x-2"
                      >
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-4 w-full py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors">
                    Hire from this Category
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-12 text-center bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-graphite mb-2">Can't find what you're looking for?</h3>
        <p className="text-gray-600 mb-4">
          Contact us for custom workforce solutions tailored to your specific requirements.
        </p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
};

export default WorkCategories;
