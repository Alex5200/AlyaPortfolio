import PortfolioPhoto from "../assets/photo_portfolio.jpg"
const AboutMe = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <img
            src={PortfolioPhoto}
            alt="Алевтина"
            className="w-64 h-64 rounded-full border-4 border-green-100 shadow-lg mb-6 object-cover"
          />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Обо мне</h2>
          <p className="text-gray-700 max-w-3xl">
            Здравствуйте! Меня зовут Алевтина, являюсь действующим дизайнером-проектировщиком. 
            Разрабатываю рабочую документацию в основном в ArhiCAD.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            {/* <svg className="w-8 h-8 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14h2v-2H5v-1c0-1.1.9-2 2-2h14v2h-2V7c0-1.1.9-2 2-2V5c0-1.1-.9-2-2-2zm0 16H5V7h14v12z"/>
            </svg> */}
            Опыт работы
          </h3>
          <div className="pl-8 border-l-4 border-green-700">
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Леруа Мерлен (Лемана ПРО) отдел ванных комнат</h4>
              <p className="text-gray-600 text-sm mb-2">Специалист по поо(чертежи, подбор и подсчет черновых и чистовых материалов) - 6 месяцев</p>
              <ul className="list-disc list-inside text-gray-700 text-sm ml-4 space-y-1">
                <li>Разработка полного комплекта чертежей</li>
                <li>Взаимодействие с заказчиками и подрядчиками</li>
              </ul>
            </div>
          </div>
           <div className="pl-8 border-l-4 border-green-700">
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-gray-900 mb-2"> ВПК НПО Машиностроения</h4>
              <p className="text-gray-600 text-sm mb-2">Техник - 1 год и 8 месяцев</p>
              <ul className="list-disc list-inside text-gray-700 text-sm ml-4 space-y-1">
                <li> Обмеры производственных помещений включая оборудование</li>
                <li>Оформление технологических указаний</li>
                <li> Проектирование чертежей на ремонт и реконструкцию производственных и офисных помещений</li>
                <li>Проектирование чертежей на установку оборудования в цехах</li>
                <li>Разработка планировок по принципу 5S</li>
                <li> Работа с внутренними регламентами и документацией предприятия</li>

              </ul>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            {/* <svg className="w-8 h-8 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg> */}
            Образование
          </h3>
            <div className="pl-8 border-l-4 border-green-700 flex">
            <div className='text-right justify-right my-auto'>
              <p className=' text-xl'>2027</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2"> Московский технологический институт "ВТУ", Москва</h4>
              <p className="text-gray-600 text-sm"> Строительство, Промышленное и гражданское строительство (инженер, инженер-архитектор) </p>
            </div>
          </div>
          <div className="pl-8 border-l-4 border-green-700 flex">
             <div className='text-right justify-right my-auto'>
              <p className=' text-xl'>2023</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Колледж Архитектуры Дизайна и Реинжиниринга №26</h4>
              <p className="text-gray-600 text-sm">Дизайн по отраслям 2019-2023г</p>
            </div>
          </div>
        </div>
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            {/* <svg className="w-8 h-8 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg> */}
            Повышение квалификации, курсы
          </h3>
          <div className="pl-8 border-l-4 border-green-800 flex">
            <div className='text-center justify-center my-auto'>
              <p className=' text-2xl'>2024</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2"> Квалификация</h4>
              <p className="text-gray-600 text-sm">  АНОДПО «Московская академия сельского хозяйства», Садовник 2 категории </p>
            </div>
          </div>
          <div className="pl-8 border-l-4 border-green-800 flex">
            <div className='text-center justify-center my-auto'>
              <p className=' text-2xl'>2024</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2"> Повышение квалификации</h4>
              <p className="text-gray-600 text-sm">АНОДПО «Московская академия сельского хозяйства», Цветоводство</p>
            </div>
          </div>
          <div className="pl-8 border-l-4 border-green-800 flex">
            <div className='text-center justify-center my-auto'>
              <p className=' text-2xl'>2020</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2"> WorlSkills</h4>
              <p className="text-gray-600 text-sm"> WorldSkills Russia совместно с ФГБОУ «ВДЦ Орленок», Дизайн интерьера</p>
            </div>
          </div>
          <div className="pl-8 border-l-4 border-green-800 flex">
            <div className='text-center justify-center my-auto'>
              <p className=' text-2xl'>2018</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2"> Свидетельство</h4>
              <p className="text-gray-600 text-sm"> АНОДО Центр художественного и эстетического развития «Параллель»</p>
            </div>
          </div>
        </div>
        <div className="flex items-center mb-8">
          <svg className="w-6 h-6 text-green-900  mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <span className="text-gray-700">3+ лет опыта</span>
        </div>
              
        <div className="flex flex-wrap gap-3">
          {[ "ArchiCAD",      "3ds Max",       "Adobe Photoshop",      "AutoCAD",      "Procreate",      "3D Ceramics ",
 "Компас",      "ChatGPT",      "MS Word",      "Exel",      "Разработка концепции", 
 "Дизайн интерьера",      "Визуализация",      "Проектирование",      "Чтение чертежей", 
 "Разработка технических заданий",     "Дизайн",     " разработка чертежей", "Разработка проектной документации" ].map((skill, i) => (
            <span key={i} className="px-4 py-2 bg-green-100/30 text-green-700 rounded-full text-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;