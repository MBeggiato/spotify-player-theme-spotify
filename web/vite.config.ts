import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(__dirname, '..')
const themeSource = resolve(repoRoot, 'theme.toml')
const themeDest = resolve(__dirname, 'public/theme.toml')

function copyThemeToml() {
  if (!existsSync(themeSource)) {
    console.warn('theme.toml not found at repo root')
    return
  }
  mkdirSync(dirname(themeDest), { recursive: true })
  cpSync(themeSource, themeDest)
}

function spaFallbackPlugin() {
  return {
    name: 'spa-fallback',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      const indexHtml = resolve(distDir, 'index.html')
      if (existsSync(indexHtml)) {
        cpSync(indexHtml, resolve(distDir, '404.html'))
      }
    },
  }
}

export default defineConfig({
  base: '/spotify-player-themes/',
  plugins: [
    {
      name: 'copy-theme-toml',
      buildStart() {
        copyThemeToml()
      },
    },
    react(),
    tailwindcss(),
    spaFallbackPlugin(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})
