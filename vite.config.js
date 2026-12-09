
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projectLocations } from './src/data/projects.js'
import { sitePages } from './src/data/siteMetadata.js'

function staticSeoFiles(siteUrl) {
  let origin = ''
  if (siteUrl) {
    try {
      const parsed = new URL(siteUrl)
      if (['http:', 'https:'].includes(parsed.protocol)) origin = parsed.origin
    } catch {
      origin = ''
    }
  }

  const paths = [
    ...sitePages.map(({ path }) => path),
    ...projectLocations.map(({ id }) => `/projects/${id}`)
  ]

  const sitemap = origin
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`
    : ''

  const robots = `User-agent: *\nAllow: /${origin ? `\nSitemap: ${origin}/sitemap.xml` : ''}\n`

  return {
    name: 'rvm-static-seo-files',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split('?')[0]
        if (path === '/robots.txt') {
          response.setHeader('Content-Type', 'text/plain; charset=utf-8')
          response.end(robots)
        } else if (path === '/sitemap.xml' && sitemap) {
          response.setHeader('Content-Type', 'application/xml; charset=utf-8')
          response.end(sitemap)
        } else next()
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!siteUrl) return
      if (!origin) this.warn('VITE_SITE_URL must be an absolute http(s) URL; canonical URLs and sitemap were omitted.')
      if (!sitemap) return
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemap,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')

  return {
    // GitHub Pages repository deployment path
    base: '/renewable-energy-website/',

    optimizeDeps: { include: ['three'] },

    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'three-core', test: /node_modules\/three\//, priority: 12 },
              { name: 'three-vendor', test: /node_modules\/(?:@react-three|@use-gesture|maath)\//, priority: 10 },
            ],
          },
        },
      },
    },

    plugins: [
      react(),
      tailwindcss(),
      staticSeoFiles(env.VITE_SITE_URL)
    ],
  }
})
