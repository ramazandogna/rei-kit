import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Every entry is imported whole on purpose, so the bundle is large by design.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: { chunkSizeWarningLimit: 2000 },
})
