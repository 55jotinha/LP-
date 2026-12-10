import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const projectRoot = resolve(import.meta.dirname, '..')
const htmlPath = resolve(projectRoot, 'index.html')
const html = await readFile(htmlPath, 'utf8')

const checks = {
  appRoot: html.includes('<div id="root"></div>'),
  inlineJavaScript: /<script(?:\s[^>]*)?>[\s\S]+<\/script>/.test(html),
  noExternalJavaScript: !/<script[^>]+src=/.test(html),
  inlineStyles: /<style(?:\s[^>]*)?>[\s\S]+<\/style>/.test(html),
  noSourceTsx: !html.includes('/src/main.tsx'),
  noBuildPlaceholder: !html.includes('SEO_META'),
}

for (const [name, passed] of Object.entries(checks)) {
  if (!passed) throw new Error(`Verificação falhou: ${name}`)
}

const uniqueAssets = [
  'public/assets/hero/portfolio-civic-g9.webp',
  'public/assets/about/bodywork-detail.webp',
  'public/assets/hero/bmw-serie-3.webp',
  'public/assets/hero/hero-porsche.webp',
  'public/assets/hero/final-cta.webp',
  'public/assets/about/specialist.webp',
  'public/assets/results/bmw-antes.jpg',
  'public/assets/results/bmw-depois.jpg',
  'public/assets/services/polimento-tecnico.webp',
  'public/assets/services/vitrificacao.webp',
  'public/assets/services/higienizacao-interna.webp',
  'public/assets/services/lavagem-detalhada.webp',
  'public/assets/services/protecao-pintura.webp',
  'public/assets/services/revitalizacao-farois.webp',
]

if (!html.includes('public/assets/')) throw new Error('O HTML não aponta para a pasta local de imagens.')

for (const relativePath of uniqueAssets) {
  await access(resolve(projectRoot, relativePath))
}

console.log(`index.html validado: código incorporado e ${uniqueAssets.length} imagens locais disponíveis.`)
