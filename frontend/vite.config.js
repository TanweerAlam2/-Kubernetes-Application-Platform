import { defineConfig } from 'vite';
export default defineConfig({
  // The requested public/index.html is kept as a reference copy; Vite uses ../index.html.
  publicDir: false,
  server: { port: 5173, proxy: { '/api': { target: 'http://localhost:5000', changeOrigin: true } } }
});
