import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const n8nTarget = env.VITE_N8N_PROXY_TARGET || 'http://localhost:5678';

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/n8n': {
          target: n8nTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/n8n/, '')
        }
      }
    }
  };
});
