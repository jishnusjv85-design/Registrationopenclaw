/**
 * Service Category Page - Lists workers by category
 */
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { mockAPI, categories } from '../utils/mockData';
import WorkerCard from '../components/WorkerCard';

const ServiceCategory = () => {
  const { categoryId } = useParams();
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const categoryData = categories.find(c => c.id === parseInt(categoryId));
      setCategory(categoryData);
      
      const workersData = await mockAPI.getWorkersByCategory(parseInt(categoryId));
      
      // Load workers from localStorage and filter by category
      const savedWorkers = JSON.parse(localStorage.getItem('WorkHiveWorkers') || '[]');
      const savedWorkersInCategory = savedWorkers.filter(
        w => w.categoryId === parseInt(categoryId)
      );
      
      // Merge mock data with saved workers
      const allWorkers = [...workersData, ...savedWorkersInCategory];
      
      setWorkers(allWorkers);
      setLoading(false);
    };

    loadData();
  }, [categoryId]);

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
        <h1 className="text-4xl font-bold text-graphite mb-2">
          {category?.icon} {category?.name}
        </h1>
        <p className="text-gray-600">{category?.description}</p>
      </div>

      {workers.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600">No workers available in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceCategory;
