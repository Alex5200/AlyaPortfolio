// src/components/WorkExample.jsx
import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker?url';

import Kruzenshtern from "./kruzenshtern.pdf";
import Kabrisheva from "./Карбышева.pdf";
import Svoboda from "./Свобода.pdf";
import Krasnodar from "./Краснодар.pdf";

// Устанавливаем путь к worker'у
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const WorkExamples = () => {
  // Данные о работах.
  const works = [
    {
      title: "Дизайн проект квартиры",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: Kruzenshtern,
      pages: "32 стр.",
      id: 1,
    },
    {
      title: "Дизайн проект квартиры",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: Kabrisheva,
      pages: "31 стр.",
      id: 2,
    },
    {
      title: "Дизайн проект квартиры",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: Krasnodar,
      pages: "27 стр.",
      id: 3,
    },
    {
      title: "Дизайн проект квартиры",
      desc: "Детализированный чертеж",
      year: "2023 г.",
      pdfUrl: Svoboda,
      pages: "27 стр.",
      id: 4,
    },
  ];

  // Ссылки на canvas для каждой карточки
  const canvasRefs = useRef({});

  // Состояние загрузки
  const [loadingStates, setLoadingStates] = useState({});

  useEffect(() => {
    // Функция для рендеринга превью PDF
    const renderPDFPreview = async (pdfUrl, canvasId, workId) => {
      setLoadingStates((prev) => ({ ...prev, [workId]: true }));

      try {
        const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
        const page = await pdf.getPage(1);
        const scale = 1.5;
        const viewport = page.getViewport({ scale });

        const canvas = canvasRefs.current[canvasId];
        if (!canvas) {
          console.error(`Canvas ${canvasId} not found`);
          return;
        }

        const context = canvas.getContext('2d');
        if (!context) {
          console.error("Не удалось получить 2D контекст для canvas");
          return;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;

        console.log(`PDF preview rendered for ${pdfUrl}`);
      } catch (error) {
        console.error("Ошибка при загрузке или рендеринге PDF:", error);
        const canvas = canvasRefs.current[canvasId];
        if (canvas) {
          canvas.style.display = 'none';
        }
      } finally {
        setLoadingStates((prev) => ({ ...prev, [workId]: false }));
      }
    };

    // Рендерим превью для всех работ
    works.forEach((work) => {
      const canvasId = `pdf-canvas-${work.id}`;
      renderPDFPreview(work.pdfUrl, canvasId, work.id);
    });
  }, []); // Запускаем один раз при монтировании

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 font-lora">Примеры работ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work) => (
            <div
              key={work.id}
              className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Контейнер для PDF превью */}
              <div className="relative h-64 bg-gray-100 flex items-center justify-center">
                {loadingStates[work.id] ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  <>
                    <canvas
                      ref={(el) => {
                        canvasRefs.current[`pdf-canvas-${work.id}`] = el;
                      }}
                      id={`pdf-canvas-${work.id}`}
                      className="w-full h-full object-cover"
                      aria-label={`Превью PDF: ${work.title}`}
                    />
                    {/* <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                      {work.pages}
                    </div> */}
                  </>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{work.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{work.desc}</p>
                {/* <p className="text-gray-500 text-sm mb-4">{work.year}</p> */}
                <div className="flex justify-between items-center">
                  <a
                    href={work.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-[#1e302a] text-sm font-medium flex items-center"
                  >
                    Подробнее
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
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