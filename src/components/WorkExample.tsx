// src/components/WorkExamples.tsx
import React, { useEffect, useRef } from 'react';

// Импортируем worker для PDF.js
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker?url';

// Устанавливаем путь к worker'у
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// Определяем тип для данных о работе
interface WorkItem {
  title: string;
  desc: string;
  year: string;
  pdfUrl: string; // Путь к PDF файлу
  pages: string;  // Количество страниц (строковое представление)
  id: number;     // Уникальный ID
}

const WorkExamples: React.FC = () => {
  // Данные о работах.
  const works: WorkItem[] = [
    {
      title: "Дизайн проект квартиры 73квм",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: "./assets/крузенштерна.pdf",
      pages: "32 стр.",
      id: 1
    },
    {
      title: "Дизайн проект квартиры 73квм",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: "/samples/sample2.pdf",
      pages: "31 стр.",
      id: 2
    },
    {
      title: "Дизайн проект квартиры 73квм",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: "/samples/sample3.pdf",
      pages: "27 стр.",
      id: 3
    }
  ];

  // Ссылки на canvas для каждой карточки. Используем Record для типизации.
  const canvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  useEffect(() => {
    // Функция для рендеринга превью PDF
    const renderPDFPreview = async (pdfUrl: string, canvasId: string) => {
      try {
        // Загружаем PDF документ
        const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
        // Получаем первую страницу
        const page = await pdf.getPage(1);

        // Устанавливаем масштаб
        const scale = 1.5;
        const viewport = page.getViewport({ scale });

        // Получаем canvas
        const canvas = canvasRefs.current[canvasId];
        if (!canvas) return; // Защита от race conditions

        const context = canvas.getContext('2d');
        if (!context) {
            console.error("Не удалось получить 2D контекст для canvas");
            return;
        }
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        // Рендерим страницу на canvas
        await page.render({
          canvasContext: context,
          viewport: viewport
        }).promise;

        console.log(`PDF preview rendered for ${pdfUrl}`);
      } catch (error) {
        console.error("Ошибка при загрузке или рендеринге PDF:", error);
        // Скрываем canvas и показываем сообщение об ошибке, если нужно
        const canvas = canvasRefs.current[canvasId];
        if (canvas) {
          canvas.style.display = 'none';
          // Здесь можно добавить отображение плейсхолдера или сообщения об ошибке
        }
      }
    };

    // Рендерим превью для всех работ после монтирования компонента
    works.forEach(work => {
      const canvasId = `pdf-canvas-${work.id}`;
      // Убеждаемся, что canvas существует в DOM перед рендерингом
      if (canvasRefs.current[canvasId]) {
        renderPDFPreview(work.pdfUrl, canvasId);
      }
    });
  }, []); // Пустой массив зависимостей - эффект выполняется один раз после монтирования

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 font-lora">Примеры работ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work) => (
            <div key={work.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {/* Контейнер для PDF превью */}
              <div className="relative h-64 bg-gray-100">
                <canvas
                  ref={(el) => (canvasRefs.current[`pdf-canvas-${work.id}`] = el)}
                  id={`pdf-canvas-${work.id}`}
                  className="w-full h-full object-cover"
                  aria-label={`Превью PDF: ${work.title}`} // Для доступности
                />
                {/* Индикатор количества страниц */}
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                  {work.pages}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{work.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{work.desc}</p>
                <p className="text-gray-500 text-sm mb-4">{work.year}</p>
                <div className="flex justify-between items-center">
                  <a
                    href={work.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-[#1e302a] text-sm font-medium flex items-center"
                  >
                    Подробнее
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExamples;