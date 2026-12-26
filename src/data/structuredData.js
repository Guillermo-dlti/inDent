import logo from '../assets/logo-color.png'
import { site } from './site'

/** Datos de Dentist para buscadores, solo con los campos que ya existen. */
export function dentistData() {
  const { nombre, lema, url, direccion, coordenadas, telefono, instagram } =
    site
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: `${nombre}, ${lema}`,
    url,
    logo: `${url}${logo}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: direccion.calle,
      addressLocality: direccion.ciudad,
      addressRegion: direccion.estado,
      postalCode: direccion.codigoPostal,
      addressCountry: 'MX',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: coordenadas.lat,
      longitude: coordenadas.lng,
    },
    ...(telefono && { telephone: telefono }),
    ...(instagram && { sameAs: [`https://www.instagram.com/${instagram}/`] }),
  }
}
