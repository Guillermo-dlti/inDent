import { listoParaBuscadores, site } from './site'

/** Etiquetas de una página de pages.js. */
export function pageMeta({ path, title, description }) {
  const url = site.url && `${site.url}${path}`

  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'es_MX' },
    { property: 'og:site_name', content: site.nombre },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    ...(url
      ? [
          { property: 'og:url', content: url },
          { property: 'og:image', content: `${site.url}/og.png` },
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
          { name: 'twitter:card', content: 'summary_large_image' },
        ]
      : []),
    ...(site.publicado ? [] : [noindex]),
    ...(listoParaBuscadores
      ? [{ tagName: 'link', rel: 'canonical', href: url }]
      : []),
  ]
}

export const noindex = { name: 'robots', content: 'noindex' }
