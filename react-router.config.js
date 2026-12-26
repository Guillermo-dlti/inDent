import { rename, rmdir } from 'node:fs/promises'
import { join } from 'node:path'
import { listoParaBuscadores } from './src/data/site'

const prerender = [
  '/',
  '/servicios',
  '/doctora',
  '/contacto',
  '/aviso-de-privacidad',
  '/robots.txt',
  '/404',
]

if (listoParaBuscadores) prerender.push('/sitemap.xml')

export default {
  appDirectory: 'src',
  ssr: false,
  prerender,
  // El hosting busca la página de error en 404.html, no en 404/index.html.
  async buildEnd({ reactRouterConfig }) {
    const client = join(reactRouterConfig.buildDirectory, 'client')
    await rename(join(client, '404/index.html'), join(client, '404.html'))
    await rmdir(join(client, '404'))
  },
}
