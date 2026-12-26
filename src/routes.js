import { index, route } from '@react-router/dev/routes'

export default [
  index('pages/Home.jsx'),
  route('servicios', 'pages/Services.jsx'),
  route('doctora', 'pages/Doctor.jsx'),
  route('contacto', 'pages/Contact.jsx'),
  route('aviso-de-privacidad', 'pages/Privacy.jsx'),
  route('*', 'pages/NotFound.jsx'),
]
