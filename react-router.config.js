import { listoParaBuscadores } from './src/data/site'

const prerender = [
  '/',
  '/servicios',
  '/doctora',
  '/contacto',
  '/aviso-de-privacidad',
  '/robots.txt',
]

if (listoParaBuscadores) prerender.push('/sitemap.xml')

export default {
  appDirectory: 'src',
  ssr: false,
  prerender,
}
