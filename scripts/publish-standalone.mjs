import { copyFile, cp, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const projectRoot = resolve(import.meta.dirname, '..')
const builtHtml = resolve(projectRoot, 'dist', 'source.html')
const publicIndex = resolve(projectRoot, 'index.html')
const deployIndex = resolve(projectRoot, 'dist', 'index.html')
const publicAssets = resolve(projectRoot, 'public')
const deployPublicAssets = resolve(projectRoot, 'dist', 'public')

const contents = await readFile(builtHtml, 'utf8')
if (!contents.includes('<div id="root"></div>') || !contents.includes('<script')) {
  throw new Error('O HTML compilado não contém a aplicação esperada.')
}

await copyFile(builtHtml, publicIndex)
await copyFile(builtHtml, deployIndex)
await cp(publicAssets, deployPublicAssets, { recursive: true })
console.log('index.html autônomo atualizado na raiz e preparado em dist para publicação.')
