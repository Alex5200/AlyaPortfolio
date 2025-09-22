import React from 'react';

const Contact = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Свяжитесь со мной</h2>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Контактная информация</h3>
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center">
              {/* <svg className="w-6 h-6 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14h2v-2H5v-1c0-1.1.9-2 2-2h14v2h-2V7c0-1.1.9-2 2-2V5c0-1.1-.9-2-2-2zm0 16H5V7h14v12z"/>
              </svg> */}
              <span className="text-gray-700">@Alya_Wolf29</span>
            </div>
            <div className="flex items-center justify-center">
              {/* <svg className="w-6 h-6 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg> */}
              <span className="text-gray-700">example@example.com</span>
            </div>
          </div>
          <div className="mt-6 text-center">
            <button className="px-6 py-3 bg-green-900 text-white rounded-lg shadow-md hover:bg-green-700 transition duration-200 flex items-center justify-center mx-auto">
              {/* <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg> */}
              Написать в Telegram
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;