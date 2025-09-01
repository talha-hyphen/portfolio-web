import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

import react from '@vitejs/plugin-react'
// add tailwind config file
// https://vite.dev/config/
export default defineConfig({
  plugins: [ tailwindcss(),react()],
})
