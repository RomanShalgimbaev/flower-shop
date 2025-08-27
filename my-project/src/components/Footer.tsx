import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const phoneNumber = "+77476116267";
  const whatsappNumber = "77476116267";

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🌸</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">EYWA FLOWERS</h3>
                <p className="text-gray-400 text-sm">Цветы и оформление торжеств</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Мы создаем незабываемые моменты с помощью прекрасных цветочных композиций и 
              профессионального оформления торжеств. Ваше счастье - наша миссия.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Контактная информация</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-emerald-400" />
                <span className="text-gray-300">г. Алматы, Бостандыкский район, Маркова 75</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-emerald-400" />
                <span className="text-gray-300">{phoneNumber}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-emerald-400" />
                <span className="text-gray-300">info@florashop.kz</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={18} className="text-emerald-400" />
                <span className="text-gray-300">Ежедневно: 8:00 - 22:00</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Связаться с нами</h4>
            <div className="flex space-x-3">
              <button
                onClick={handlePhoneClick}
                className="flex items-center justify-center w-12 h-12 bg-emerald-600 hover:bg-emerald-700 rounded-full transition-colors duration-200"
              >
                <Phone size={20} />
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center w-12 h-12 bg-green-600 hover:bg-green-700 rounded-full transition-colors duration-200"
              >
                <MessageCircle size={20} />
              </button>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Мы всегда готовы помочь вам выбрать идеальные цветы для любого случая.
            </p>
            
            <div className="flex items-center space-x-4 mt-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">VISA</span>
                </div>
                <div className="w-8 h-5 bg-red-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">MC</span>
                </div>
              </div>
              <span className="text-gray-400 text-xs">Принимаем к оплате</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-400">
            <div>
              <h4 className="text-white font-semibold mb-3">Реквизиты компании</h4>
              <div className="space-y-1">
                <p><span className="text-gray-500">ИП:</span> eywaflowers</p>
                <p><span className="text-gray-500">Адрес:</span> г. Алматы, Бостандыкский район, Маркова 75</p>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Банковские реквизиты</h4>
              <div className="space-y-1">
                <p><span className="text-gray-500">Банк:</span> АО "Фридом Банк Казахстан"</p>
                <p><span className="text-gray-500">БИК:</span> KSNVKZKA</p>
                <p><span className="text-gray-500">ИИК (IBAN):</span> KZ64551A602134138KZT</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 EYWA FLOWERS. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;