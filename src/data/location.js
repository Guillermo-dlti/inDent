import { site } from './site'

const { nombre, direccion, coordenadas, googlePlaceId } = site

export const colonia = `${direccion.colonia}, ${direccion.codigoPostal} ${direccion.ciudad}, ${direccion.estado}`

export const direccionCompleta = `${direccion.calle}, ${colonia}`

export const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${nombre}, ${direccionCompleta}`)}&destination_place_id=${googlePlaceId}`

export const wazeUrl = `https://waze.com/ul?ll=${coordenadas.lat}%2C${coordenadas.lng}&navigate=yes`
