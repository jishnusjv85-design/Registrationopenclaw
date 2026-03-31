/**
 * Admin Dashboard - Manage workers, bookings, and equipment
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockAPI, workers, equipment, categories } from '../utils/mockData';
import { useCart } from '../context/CartContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { scrollToTop } from '../utils/scrollUtils';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { bookings } = useCart();
  const [activeTab, setActiveTab] = useState('overview');
  const [workersList, setWorkersList] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const workersData = await mockAPI.getWorkers();
      const equipmentData = await mockAPI.getEquipment();
      
      // Load workers from localStorage and merge with mock data
      const savedWorkers = JSON.parse(localStorage.getItem('bWorkHiveWorkers') || '[]');
      const allWorkers = [...workersData, ...savedWorkers];
      
      // Load equipment from localStorage and merge with mock data
      const savedEquipment = JSON.parse(localStorage.getItem('bWorkHiveEquipment') || '[]');
      const allEquipment = [...equipmentData, ...savedEquipment];
      
      setWorkersList(allWorkers);
      setEquipmentList(allEquipment);
    };

    loadData();
  }, []);

  const stats = {
    totalWorkers: workersList.length,
    totalEquipment: equipmentList.length,
    totalBookings: bookings.length,
    availableEquipment: equipmentList.filter(e => e.available > 0).length,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-graphite mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        {['overview', 'workers', 'equipment', 'bookings'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-primary'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <div className="text-center">
                <div className="text-4xl mb-2">👷</div>
                <div className="text-3xl font-bold text-primary mb-1">{stats.totalWorkers}</div>
                <div className="text-gray-600">Total Workers</div>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-4xl mb-2">🔧</div>
                <div className="text-3xl font-bold text-primary mb-1">{stats.totalEquipment}</div>
                <div className="text-gray-600">Total Equipment</div>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-4xl mb-2">📅</div>
                <div className="text-3xl font-bold text-primary mb-1">{stats.totalBookings}</div>
                <div className="text-gray-600">Total Bookings</div>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-4xl mb-2">✅</div>
                <div className="text-3xl font-bold text-primary mb-1">{stats.availableEquipment}</div>
                <div className="text-gray-600">Available Equipment</div>
              </div>
            </Card>
          </div>

          <Card>
            <h2 className="text-xl font-bold mb-4 text-graphite">Quick Actions</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" onClick={() => {
                navigate('/admin/add-worker');
                scrollToTop();
              }}>
                Add New Worker
              </Button>
              <Button variant="primary" onClick={() => {
                navigate('/admin/add-equipment');
                scrollToTop();
              }}>
                Add New Equipment
              </Button>
              <Button variant="secondary" onClick={() => {
                navigate('/admin/reports');
                scrollToTop();
              }}>
                View Reports
              </Button>
              <Button variant="secondary">Export Data</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Workers Tab */}
      {activeTab === 'workers' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-graphite">Workers Management</h2>
            <Button variant="primary" onClick={() => {
              navigate('/admin/add-worker');
              scrollToTop();
            }}>
              Add Worker
            </Button>
          </div>

          {/* Category Filter Buttons */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-3">
              <Button
                variant={selectedCategory === null ? 'primary' : 'outline'}
                onClick={() => {
                  setSelectedCategory(null);
                  scrollToTop();
                }}
                className="mb-2"
              >
                All Workers ({workersList.length})
              </Button>
              {categories.map((category) => {
                const categoryWorkers = workersList.filter(
                  (w) => w.categoryId === category.id || w.category === category.name
                );
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'primary' : 'outline'}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      scrollToTop();
                    }}
                    className="mb-2"
                  >
                    {category.icon} {category.name} ({categoryWorkers.length})
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Filtered Workers List */}
          {(() => {
            const filteredWorkers = selectedCategory === null
              ? workersList
              : workersList.filter(
                  (w) => w.categoryId === selectedCategory || w.category === categories.find(c => c.id === selectedCategory)?.name
                );
            
            if (filteredWorkers.length === 0) {
              return (
                <Card>
                  <div className="text-center py-8">
                    <p className="text-gray-600 text-lg mb-2">
                      No workers found in this category.
                    </p>
                    <Button
                      variant="primary"
                      onClick={() => {
                        navigate('/admin/add-worker');
                        scrollToTop();
                      }}
                    >
                      Add New Worker
                    </Button>
                  </div>
                </Card>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredWorkers.map((worker) => (
              <Card key={worker.id}>
                <div className="text-center mb-4">
                  <div className="mb-2 flex justify-center">
                    {worker.image && worker.image.startsWith('http') ? (
                      <img 
                        src={worker.image} 
                        alt={worker.name}
                        className="w-24 h-24 object-cover rounded-full border-2 border-gray-200 shadow-md"
                        loading="lazy"
                      />
                    ) : (
                      <div className="text-5xl">{worker.image}</div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-graphite">{worker.name}</h3>
                  <p className="text-gray-600">{worker.category}</p>
                </div>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <span className="font-semibold">{worker.rating} ⭐</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold">₹{worker.price}/hr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={worker.available ? 'text-green-600' : 'text-red-600'}>
                      {worker.available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" className="flex-1 text-sm py-2">
                    Edit
                  </Button>
                  <Button variant="danger" className="flex-1 text-sm py-2">
                    Delete
                  </Button>
                </div>
              </Card>
                ))}
              </div>
            );
          })()}
        </div>
      )}

      {/* Equipment Tab */}
      {activeTab === 'equipment' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-graphite">Equipment Management</h2>
            <Button variant="primary" onClick={() => {
              navigate('/admin/add-equipment');
              scrollToTop();
            }}>
              Add Equipment
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipmentList.map((item) => (
              <Card key={item.id}>
                <div className="text-center mb-4">
                  <div className="text-5xl mb-2">{item.image}</div>
                  <h3 className="text-xl font-bold text-graphite">{item.name}</h3>
                  <p className="text-gray-600">{item.category}</p>
                </div>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold">₹{item.price}/day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available:</span>
                    <span className={item.available > 0 ? 'text-green-600' : 'text-red-600'}>
                      {item.available} units
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" className="flex-1 text-sm py-2">
                    Edit
                  </Button>
                  <Button variant="danger" className="flex-1 text-sm py-2">
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div>
          <h2 className="text-2xl font-bold text-graphite mb-6">Recent Bookings</h2>

          {bookings.length === 0 ? (
            <Card>
              <p className="text-center text-gray-600 py-8">No bookings yet.</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking, index) => (
                <Card key={index}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-graphite mb-2">
                        {booking.workerName || 'Equipment Rental'}
                      </h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        {booking.date && (
                          <div>
                            <span className="font-semibold">Date:</span> {booking.date}
                          </div>
                        )}
                        {booking.time && (
                          <div>
                            <span className="font-semibold">Time:</span> {booking.time}
                          </div>
                        )}
                        {booking.bookingId && (
                          <div>
                            <span className="font-semibold">Booking ID:</span> {booking.bookingId}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary mb-2">
                        {booking.price ? `₹${booking.price}` : 'N/A'}
                      </div>
                      <span className="inline-block bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                        {booking.status || 'Confirmed'}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
