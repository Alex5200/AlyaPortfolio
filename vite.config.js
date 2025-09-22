import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
     tailwindcss()],
      build: {
        rollupOptions: {
          output: {
            manualChunks: {
              // Выносим pdfjs в отдельный чанк
              pdfjs: ['pdfjs-dist'],
              // Можно вынести и другие тяжелые библиотеки
              // vendor: ['lodash', 'axios', 'react', 'react-dom']
            }
          }
        },
  }
})
