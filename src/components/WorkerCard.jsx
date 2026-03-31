/**
 * WorkerCard Component - Displays worker information in a card format
 */
import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import { scrollToTop } from '../utils/scrollUtils';

const WorkerCard = ({ worker }) => {
  return (
    <Card className="h-full">
      <Link to={`/worker/${worker.id}`} onClick={scrollToTop} className="block">
        <div className="text-center">
          <div className="text-6xl mb-4">{worker.image}</div>
          <h3 className="text-xl font-bold text-graphite mb-2">{worker.name}</h3>
          <p className="text-gray-600 mb-3">{worker.category}</p>
          
          <div className="flex items-center justify-center space-x-2 mb-3">
            <span className="text-yellow-500">⭐</span>
            <span className="font-semibold">{worker.rating}</span>
            <span className="text-gray-500">({worker.reviews} reviews)</span>
          </div>
          
          <div className="flex items-center justify-center space-x-1 mb-4">
            <span className="text-2xl font-bold text-primary">₹{worker.price}</span>
            <span className="text-gray-600">/hour</span>
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {worker.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="bg-lightBg text-graphite text-xs px-2 py-1 rounded"
              >
                {skill}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <span>📍</span>
            <span>{worker.location}</span>
          </div>
        </div>
      </Link>
    </Card>
  );
};

export default WorkerCard;
