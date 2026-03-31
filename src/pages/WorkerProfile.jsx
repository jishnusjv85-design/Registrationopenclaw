/**
 * Worker Profile Page - Detailed worker information, reviews, and booking button
 */
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockAPI, reviews } from '../utils/mockData';
import Button from '../components/Button';
import Card from '../components/Card';
import { scrollToTop } from '../utils/scrollUtils';

const WorkerProfile = () => {
  const { workerId } = useParams();
  const [worker, setWorker] = useState(null);
  const [workerReviews, setWorkerReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      let workerData = await mockAPI.getWorkerById(workerId);
      
      // If not found in mock data, check localStorage
      if (!workerData) {
        const savedWorkers = JSON.parse(localStorage.getItem('WorkHiveWorkers') || '[]');
        workerData = savedWorkers.find(w => w.id === parseInt(workerId));
      }
      
      setWorker(workerData);
      setWorkerReviews(reviews[workerId] || []);
      setLoading(false);
    };

    loadData();
  }, [workerId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl text-red-600">Worker not found.</p>
        <Link to="/" onClick={scrollToTop} className="text-primary mt-4 inline-block">Go back home</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">
              <div className="text-8xl">{worker.image}</div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-graphite mb-2">{worker.name}</h1>
                <p className="text-xl text-gray-600 mb-4">{worker.category}</p>
                
                <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
                  <span className="text-yellow-500 text-2xl">⭐</span>
                  <span className="text-2xl font-bold">{worker.rating}</span>
                  <span className="text-gray-600">({worker.reviews} reviews)</span>
                </div>
                
                <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-600 mb-4">
                  <span>📍</span>
                  <span>{worker.location}</span>
                </div>
                
                <div className="flex items-center justify-center md:justify-start space-x-1 mb-6">
                  <span className="text-3xl font-bold text-primary">₹{worker.price}</span>
                  <span className="text-gray-600">/hour</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3 text-graphite">About</h2>
              <p className="text-gray-700">{worker.bio}</p>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3 text-graphite">Skills & Services</h2>
              <div className="flex flex-wrap gap-2">
                {worker.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-lightBg text-graphite px-4 py-2 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Reviews Section */}
          <Card className="mt-6">
            <h2 className="text-xl font-bold mb-4 text-graphite">Reviews</h2>
            {workerReviews.length === 0 ? (
              <p className="text-gray-600">No reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {workerReviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{review.user}</span>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-1">{review.comment}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-primary mb-2">₹{worker.price}</div>
              <p className="text-gray-600">per hour</p>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Availability</span>
                <span className={worker.available ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                  {worker.available ? 'Available' : 'Unavailable'}
                </span>
              </div>
            </div>

            <Link to={`/booking/${worker.id}`} onClick={scrollToTop} className="block">
              <Button variant="primary" className="w-full" disabled={!worker.available}>
                Book Now
              </Button>
            </Link>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-semibold mb-3 text-graphite">What's Included</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <span>✓</span>
                  <span>Professional service</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span>✓</span>
                  <span>Quality guarantee</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span>✓</span>
                  <span>Insured work</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
