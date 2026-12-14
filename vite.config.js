import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({

  theme: {
  },
  plugins: [tailwindcss()],
  server: {
    port: 3000,
    host: true,
    strictPort: false,
  },
})
