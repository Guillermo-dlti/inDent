import logo from '../assets/logo-color.png'
import { instagramUrl, telefonoInternacional } from './contactInfo'
import { site } from './site'

// schema.org pide HH:MM, y 00:00 a 00:00 para un día cerrado.
const time = (hora) => (hora ?? '0:00').padStart(5, '0')

const openingHours = ({ days, abre, cierra }) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: days,
  opens: time(abre),
  closes: time(cierra),
})

/** Datos de Dentist para buscadores, solo con los campos que ya existen. */
export function dentistData() {
  const { nombre, lema, url, direccion, coordenadas, horario, instagram } = site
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
    ...(telefonoInternacional && { telephone: telefonoInternacional }),
    ...(horario && { openingHoursSpecification: horario.map(openingHours) }),
    ...(instagram && { sameAs: [instagramUrl(instagram)] }),
  }
}
