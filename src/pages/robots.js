import { listoParaBuscadores, site } from '../data/site'

// Siempre permite rastrear: si se bloqueara, los buscadores no verían el noindex.
export function loader() {
  const lines = ['User-agent: *', 'Allow: /']
  if (listoParaBuscadores) {
    lines.push('', `Sitemap: ${site.url}/sitemap.xml`)
  }
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
