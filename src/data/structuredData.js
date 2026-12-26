import logo from '../assets/logo-color.png'
import { site } from './site'

/** Datos de Dentist para buscadores, solo con los campos que ya existen. */
export function dentistData() {
  const { nombre, lema, url, direccion, telefono, instagram } = site
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: `${nombre}, ${lema}`,
    url,
    logo: `${url}${logo}`,
    ...(direccion && { address: direccion }),
    ...(telefono && { telephone: telefono }),
    ...(instagram && { sameAs: [`https://www.instagram.com/${instagram}/`] }),
  }
}
