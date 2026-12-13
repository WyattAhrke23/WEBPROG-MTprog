import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const REPO = '/WEBPROG-MTprog/'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: REPO,
})
