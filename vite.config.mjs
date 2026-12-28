import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
 build: {chunkSizeWarningLimit: 700},
 plugins: [react(), {name:'legacy-page-fallback', configureServer(server) {
  server.middlewares.use((req, _res, next) => {
   if (req.url && /\.html(?:\?|$)/i.test(req.url)) req.url = '/index.html';
   next();
  });
 }}]
});
