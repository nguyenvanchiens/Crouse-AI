import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  worker: { format: 'es' },          // Pyodide cần module worker
  server: { port: 5391, open: false },
  preview: { port: 5391 }
});
