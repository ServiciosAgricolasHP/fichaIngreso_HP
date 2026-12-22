import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// El path base tiene que calzar letra por letra con la URL de GitHub Pages: si
// no, la página sale en blanco.
const BASE = '/fichaIngreso_HP/'

// Una página sola, sin service worker ni manifest: se abre desde el link que
// llega por WhatsApp, se llena una vez y no se instala.
export default defineConfig({
  base: BASE,
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
  ],
})
