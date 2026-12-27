import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

// Our JSX runtime is app code that holds the language. The React plugin lists it
// for pre-bundling, which would give the dev server a second, stale copy.
const ownRuntime = {
  name: 'own-jsx-runtime',
  configResolved(c: {optimizeDeps: {include?: string[]}}) {
    c.optimizeDeps.include = c.optimizeDeps.include?.filter((id) => !id.startsWith('@/src/i18n'));
  },
};

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react({jsxImportSource: '@/src/i18n'}), tailwindcss(), ownRuntime],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react_vendor: ['react', 'react-dom'],
            pdf_vendor: ['jspdf', 'html-to-image', 'html2pdf.js'],
            motion_vendor: ['motion'],
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
