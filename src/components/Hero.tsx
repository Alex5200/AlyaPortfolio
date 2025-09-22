import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-blue-50 pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-100 opacity-50"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-green-900 mb-4">
            Профессиональные чертежи на заказ
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Точные, детализированные чертежи для строительства, производства и дизайна.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-green-900 text-white rounded-lg shadow-md hover:bg-green-800 transition duration-200">
              Посмотреть работы
            </button>
            <button className="px-6 py-3 border border-green-600 text-green-600 rounded-lg hover:bg-blue-50 transition duration-200">
              Заказать чертеж
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;