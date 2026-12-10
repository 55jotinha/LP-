import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { siteConfig } from './src/config'

const escapeAttribute = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

export default defineConfig({
  plugins: [
    react(),
    viteSingleFile(),
    {
      name: 'development-root-entry',
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          if (request.url === '/') {
            response.statusCode = 302
            response.setHeader('Location', '/source.html')
            response.end()
            return
          }
          next()
        })
      },
    },
    {
      name: 'site-seo-meta',
      transformIndexHtml(html: string) {
        const { seo } = siteConfig
        const place = [seo.city, seo.region].filter(Boolean).join(', ')
        const description = place ? `${seo.description} Em ${place}.` : seo.description
        const image = seo.url ? new URL(seo.image, seo.url).href : seo.image
        const tags = [
          `<title>${escapeAttribute(seo.title)}</title>`,
          `<meta name="description" content="${escapeAttribute(description)}" />`,
          `<meta name="robots" content="${seo.indexable ? 'index, follow' : 'noindex, nofollow'}" />`,
          '<meta property="og:type" content="website" />',
          `<meta property="og:title" content="${escapeAttribute(seo.title)}" />`,
          `<meta property="og:description" content="${escapeAttribute(description)}" />`,
          `<meta property="og:image" content="${escapeAttribute(image)}" />`,
          '<meta property="og:locale" content="pt_BR" />',
          ...(seo.url ? [`<meta property="og:url" content="${escapeAttribute(seo.url)}" />`] : []),
        ].join('\n    ')
        return html.replace('<!--SEO_META-->', tags)
      },
    },
  ],
  build: {
    rollupOptions: {
      input: 'source.html',
    },
  },
})
