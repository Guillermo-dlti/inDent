import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import figtree from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url'
import gabarito from '@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2?url'
import Header from './components/layout/Header'
import './index.css'

export function links() {
  return [
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ...[figtree, gabarito].map((href) => ({
      rel: 'preload',
      as: 'font',
      type: 'font/woff2',
      href,
      crossOrigin: 'anonymous',
    })),
  ]
}

export function Layout({ children }) {
  return (
    <html lang="es-MX">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <div className="overflow-clip bg-white font-texto text-[18px] leading-[1.55] text-noche">
      <a
        href="#contenido"
        className="franja-noche sr-only z-30 px-6 py-3 text-white hover:text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Saltar al contenido
      </a>
      <Header />
      <Outlet />
    </div>
  )
}
