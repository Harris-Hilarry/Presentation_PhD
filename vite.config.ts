import { copyFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * GitHub Pages project site lives at:
 * https://harris-hilarry.github.io/Presentation_PhD/
 *
 * Override with VITE_BASE_PATH (must end with /), e.g. VITE_BASE_PATH=/ for a custom domain.
 * Dev server keeps base `/` so http://127.0.0.1:5173/ works unchanged.
 */
function resolveBase(command: 'build' | 'serve') {
  if (process.env.VITE_BASE_PATH) return process.env.VITE_BASE_PATH
  if (command === 'build' || process.env.GITHUB_ACTIONS) return '/Presentation_PhD/'
  return '/'
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: resolveBase(command),
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'spa-github-pages-fallback',
      closeBundle() {
        // Deep links (/photos, /cv, …) hit 404.html on GH Pages; serve the SPA shell.
        copyFileSync('dist/index.html', 'dist/404.html')
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
}))
