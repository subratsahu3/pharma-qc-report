import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/pharma-qc-report/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
