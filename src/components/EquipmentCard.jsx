/**
 * EquipmentCard Component - Displays equipment information in a card format
 */
import React from 'react';
import Card from './Card';
import Button from './Button';
import { useCart } from '../context/CartContext';

const EquipmentCard = ({ equipment }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(equipment, 1);
  };

  return (
    <Card>
      <div className="text-center">
        <div className="text-6xl mb-4">{equipment.image}</div>
        <h3 className="text-xl font-bold text-graphite mb-2">{equipment.name}</h3>
        <p className="text-gray-600 mb-3">{equipment.category}</p>
        <p className="text-sm text-gray-500 mb-4">{equipment.description}</p>
        
        <div className="flex items-center justify-center space-x-1 mb-4">
          <span className="text-2xl font-bold text-primary">₹{equipment.price}</span>
          <span className="text-gray-600">/day</span>
        </div>
        
        <div className="mb-4">
          <span className={`text-sm ${equipment.available > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {equipment.available > 0 
              ? `✓ ${equipment.available} available` 
              : '✗ Out of stock'}
          </span>
        </div>
        
        <Button
          variant="primary"
          onClick={handleAddToCart}
          disabled={equipment.available === 0}
          className="w-full"
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};

export default EquipmentCard;
