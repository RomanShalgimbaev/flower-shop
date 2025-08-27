import React from 'react';
import { Phone, MessageCircle, MapPin, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { state } = useCart();
  const phoneNumber = "+77476116267";
  const whatsappNumber = "77476116267";

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🌸</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-pink-600 bg-clip-text text-transparent">
                EYWA FLOWERS
              </h1>
              <p className="text-sm text-gray-600">Цветы и оформление торжеств</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 text-gray-700">
                <MapPin size={16} />
                <span>г. Алматы</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-700">
                <Phone size={16} />
                <span>Ежедневно 8:00-22:00</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={onCartClick}
                className="relative flex items-center space-x-1 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <ShoppingCart size={18} />
                <span className="hidden sm:inline">Корзина</span>
                {state.items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {state.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
              
              <button
                onClick={handlePhoneClick}
                className="flex items-center space-x-1 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Phone size={18} />
                <span className="hidden sm:inline">Позвонить</span>
              </button>
              
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center space-x-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <MessageCircle size={18} />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;