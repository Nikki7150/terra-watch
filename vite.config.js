import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // This creates a alias: when you fetch '/api', 
      // Vite redirects it to the NASA URL automatically
      '/api': {
        target: 'https://eonet.gsfc.nasa.gov/api/v2.1',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})