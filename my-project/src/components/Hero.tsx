import React from 'react';
import { Truck, Clock, Shield, Sparkles } from 'lucide-react';
import { images } from '../data/images';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-emerald-50 via-white to-pink-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Оформление торжеств и{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-pink-600 bg-clip-text text-transparent">
              доставка цветов
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Профессиональное оформление свадеб, корпоративов и торжеств живыми цветами. 
            Создаем сказочную атмосферу для ваших самых важных моментов.
          </p>
        </div>

        {/* Main Services Showcase */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-48 bg-gradient-to-br from-pink-400 to-rose-500 relative overflow-hidden">
              <img 
                src={images.events.wedding} 
                alt="Свадебное оформление"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Свадебное оформление</h3>
                <p className="text-sm opacity-90">Создаем сказку вашего дня</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-pink-500" />
                  <span>Арки и фотозоны</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-pink-500" />
                  <span>Букет невесты</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-pink-500" />
                  <span>Декор столов</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-48 bg-gradient-to-br from-purple-400 to-indigo-500 relative overflow-hidden">
              <img 
                src={images.events.hall} 
                alt="Оформление залов"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Оформление залов</h3>
                <p className="text-sm opacity-90">Превращаем пространство</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-purple-500" />
                  <span>Банкетные залы</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-purple-500" />
                  <span>Конференц-залы</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-purple-500" />
                  <span>Ресторанные залы</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-48 bg-gradient-to-br from-emerald-400 to-green-500 relative overflow-hidden">
              <img 
                src={images.events.outdoor} 
                alt="Выездное оформление"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Выездное оформление</h3>
                <p className="text-sm opacity-90">Любая локация</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-emerald-500" />
                  <span>Выездные церемонии</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-emerald-500" />
                  <span>Пикники и праздники</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-emerald-500" />
                  <span>Фотосессии</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-48 bg-gradient-to-br from-orange-400 to-yellow-500 relative overflow-hidden">
              <img 
                src={images.events.corporate} 
                alt="Корпоративные мероприятия"
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">Корпоративы</h3>
                <p className="text-sm opacity-90">Деловые мероприятия</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-orange-500" />
                  <span>Презентации</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-orange-500" />
                  <span>Корпоративные вечера</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Sparkles size={14} className="text-orange-500" />
                  <span>Открытие офисов</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Дополнительные услуги</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🌹</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Доставка букетов</h4>
              <p className="text-sm text-gray-600">Свежие цветы с доставкой по городу</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎨</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Флористический дизайн</h4>
              <p className="text-sm text-gray-600">Индивидуальные композиции</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📸</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Фотозоны</h4>
              <p className="text-sm text-gray-600">Красивые фоны для фотосессий</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">⏰</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Срочные заказы</h4>
              <p className="text-sm text-gray-600">Оформление за 24 часа</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <Truck className="text-emerald-600" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Быстрая доставка</h3>
            <p className="text-gray-600">Доставим ваш заказ в течение 2 часов по всему городу</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
              <Clock className="text-pink-600" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">24/7 работаем</h3>
            <p className="text-gray-600">Принимаем заказы круглосуточно, доставка с 8:00 до 22:00</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Shield className="text-purple-600" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Гарантия свежести</h3>
            <p className="text-gray-600">Только свежие цветы высокого качества от лучших поставщиков</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;