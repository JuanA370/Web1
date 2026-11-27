import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// tailwindcss() lee las clases de los .jsx y genera solo el CSS que se usa
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
