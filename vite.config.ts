import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'sync-sitemap-origin',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rawOrigin =
            process.env.SITE_URL ||
            process.env.VITE_SITE_URL ||
            process.env.VERCEL_PROJECT_PRODUCTION_URL ||
            process.env.VERCEL_URL;
          if (!rawOrigin) {
            return;
          }
          const normalizedOrigin = (
            rawOrigin.startsWith('http://') || rawOrigin.startsWith('https://')
              ? rawOrigin
              : `https://${rawOrigin}`
          ).replace(/\/+$/, '');
          const defaultOrigin =
            'https://ais-pre-oeyui2obmmlnjclnp7xlg7-605547746111.asia-east1.run.app';
          const distDir = path.resolve(__dirname, 'dist');
          for (const fileName of ['sitemap.xml', 'robots.txt']) {
            const filePath = path.join(distDir, fileName);
            if (fs.existsSync(filePath)) {
              const updated = fs
                .readFileSync(filePath, 'utf8')
                .replaceAll(defaultOrigin, normalizedOrigin);
              fs.writeFileSync(filePath, updated, 'utf8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
