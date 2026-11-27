import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite configuration for the AITM Chatbot frontend.
 * 
 * The proxy forwards all /api requests from the React dev server (port 5173)
 * to the Express backend (port 5000), so the browser never touches the backend
 * directly — API key stays safely on the server.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});
