import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, QrCode, CheckCircle, Phone, MessageCircle } from 'lucide-react';
import type { Flower } from '../data/flowers';
import type { CartItem } from '../context/CartContext';
import KaspiQR from '../assets/KaspiQR.jpg'
import HalykQR from '../assets/HalykQR.jpg'

const PaymentPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Handle both single flower and cart items
  const flower = location.state?.flower as Flower;
  const cartItems = location.state?.cartItems as CartItem[];
  const cartTotal = location.state?.total as number;

  const isCartOrder = cartItems && cartItems.length > 0;
  const orderItems = isCartOrder ? cartItems : (flower ? [{ ...flower, quantity: 1 }] : []);
  const totalAmount = isCartOrder ? cartTotal : (flower ? flower.price : 0);

  if (orderItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Заказ не найден</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
          >
            Вернуться к каталогу
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const whatsappNumber = "77476116267";
  const phoneNumber = "+77476116267";

  const handleWhatsAppClick = () => {
    const itemsList = orderItems.map(item => 
      `${item.name} (${item.quantity} шт.) - ${formatPrice(item.price * item.quantity)} ₸`
    ).join('\n');
    
    const message = `Здравствуйте! Я хочу оформить заказ:\n\n${itemsList}\n\nИтого: ${formatPrice(totalAmount)} ₸`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Назад к каталогу</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Детали заказа</h2>
            
            <div className="space-y-4 mb-6">
              {orderItems.map((item) => (
                <div key={item.id} className="flex space-x-4 border-b pb-4 last:border-b-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs">
                        {item.category}
                      </span>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Количество: {item.quantity}</p>
                        <p className="font-semibold text-emerald-600">
                          {formatPrice(item.price * item.quantity)} ₸
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-xl">
                <span className="font-bold text-gray-800">Итого к оплате:</span>
                <span className="font-bold text-emerald-600">{formatPrice(totalAmount)} ₸</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-emerald-600 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-emerald-800">Гарантия качества</h4>
                  <p className="text-sm text-emerald-700 mt-1">
                    Мы гарантируем свежесть цветов и качество доставки. 
                    Доставка в течение 2 часов по Алматы.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Способы оплаты</h2>
              
              {/* Payment Methods Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button className="bg-purple-100 text-purple-800 py-2 px-3 rounded-lg text-sm font-medium">
                  Freedom Pay
                </button>
                <button className="bg-red-100 text-red-800 py-2 px-3 rounded-lg text-sm font-medium">
                  Kaspi Pay
                </button>
                <button className="bg-blue-100 text-blue-800 py-2 px-3 rounded-lg text-sm font-medium">
                  Halyk Pay
                </button>
              </div>

              <div className="space-y-6">
                {/* Freedom Pay */}
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <QrCode size={48} className="text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Freedom Pay
                  </h3>
                  
                  {/* QR Code placeholder */}
                  <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 mb-4">
                    <div className="w-40 h-40 mx-auto bg-white border rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <QrCode size={60} className="mx-auto text-purple-600 mb-2" />
                        <p className="text-xs text-gray-600">Freedom Pay</p>
                        <p className="text-xs text-gray-500">{formatPrice(totalAmount)} ₸</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kaspi Pay */}
                <div className="text-center border-t pt-6">
                  <div className="flex justify-center mb-4">
                    <QrCode size={48} className="text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Kaspi Pay
                  </h3>
                  
                  <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 mb-4">
                    <div className="w-[160px] h-[200px] mx-auto bg-white border rounded-lg flex items-center justify-center"> 
                      <div className="text-center h-[210px]">
                        {/* <QrCode size={60} className="mx-auto text-red-600 mb-2" /> */}
                        <img src={KaspiQR} alt="Kaspi QR" className="mx-auto text-red-600 mb-2"/>
                        <p className="text-xs text-gray-600">Kaspi Pay</p>
                        <p className="text-xs text-gray-500">{formatPrice(totalAmount)} ₸</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Halyk Pay */}
                <div className="text-center border-t pt-6">
                  <div className="flex justify-center mb-4">
                    <QrCode size={48} className="text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Halyk Pay
                  </h3>
                  
                  <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 mb-4">
                    <div className="w-[160px] h-[200px] mx-auto bg-white border rounded-lg flex items-center justify-center">
                      <div className="text-center h-[210px]">
                        {/* <QrCode size={60} className="mx-auto text-blue-600 mb-2" /> */}
                        <img src={HalykQR} alt="Kaspi QR" className="mx-auto text-red-600 mb-2"/>
                        <p className="text-xs text-gray-600">Halyk Pay</p>
                        <p className="text-xs text-gray-500">{formatPrice(totalAmount)} ₸</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 bg-yellow-50 p-3 rounded-lg mt-6">
                <p className="font-medium text-yellow-800">Инструкция по оплате:</p>
                <ol className="list-decimal list-inside mt-2 space-y-1 text-left">
                  <li>Выберите удобный способ оплаты</li>
                  <li>Откройте соответствующее приложение</li>
                  <li>Нажмите "Сканировать QR"</li>
                  <li>Наведите камеру на код</li>
                  <li>Подтвердите оплату</li>
                </ol>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Оформление торжеств
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  <span>Свадебное оформление залов</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  <span>Декор корпоративных мероприятий</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span>Выездное оформление</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  <span>Фотозоны из живых цветов</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Для консультации по оформлению торжеств свяжитесь с нами
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Нужна помощь с заказом?
              </h3>
              <p className="text-gray-600 mb-4">
                Свяжитесь с нами для персональной консультации и оформления заказа
              </p>
              
              <div className="flex space-x-3">
                <button
                  onClick={handlePhoneClick}
                  className="flex-1 flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 rounded-lg transition-colors duration-200"
                >
                  <Phone size={18} />
                  <span>Позвонить</span>
                </button>
                
                <button
                  onClick={handleWhatsAppClick}
                  className="flex-1 flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg transition-colors duration-200"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;