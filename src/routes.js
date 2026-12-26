import { index, route } from '@react-router/dev/routes'
import { listoParaBuscadores } from './data/site'

export default [
  index('pages/Home.jsx'),
  route('servicios', 'pages/Services.jsx'),
  route('doctora', 'pages/Doctor.jsx'),
  route('contacto', 'pages/Contact.jsx'),
  route('aviso-de-privacidad', 'pages/Privacy.jsx'),
  route('robots.txt', 'pages/robots.js'),
  ...(listoParaBuscadores ? [route('sitemap.xml', 'pages/sitemap.js')] : []),
  route('*', 'pages/NotFound.jsx'),
]
