import React from 'react';
import { Plus } from 'lucide-react';
import type { Flower } from '../data/flowers';
import { useCart } from '../context/CartContext';

interface FlowerCardProps {
  flower: Flower;
}

const FlowerCard: React.FC<FlowerCardProps> = ({ flower }) => {
  const { dispatch } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: flower });
  };

  return (
    <div className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={flower.image}
          alt={flower.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute bottom-4 left-4">
          <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            {flower.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">
          {flower.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {flower.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-emerald-600">
              {formatPrice(flower.price)} ₸
            </span>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={addToCart}
              className="flex items-center space-x-1 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">В корзину</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowerCard;