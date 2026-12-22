import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'mobile' ? './' : '/wardwise-au/',
  plugins: [react(), tailwindcss()],
}))
