import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export default {
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(new URL('.', import.meta.url).pathname),
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
  },
};
