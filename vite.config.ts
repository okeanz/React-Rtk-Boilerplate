import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  optimizeDeps: {
    include: [
      '@reduxjs/toolkit',
      '@mantine/core',
      '@tabler/icons-react',
      'react-redux',
      'react-error-boundary',
      'react-router-dom',
      'react-dom/client',
    ],
  },
});
