import { site } from './site'

/** Enlace para llamar, con lada de México. */
export const telefonoInternacional =
  site.telefono && `+52${site.telefono.replace(/\D/g, '')}`

export const telefonoUrl =
  telefonoInternacional && `tel:${telefonoInternacional}`

/** Enlace que abre WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

/** Un renglón por grupo de días. */
export const horarioTexto = site.horario?.map(({ dias, abre, cierra }) =>
  abre ? `${dias} de ${abre} a ${cierra}` : `${dias} cerrado`,
)

export const instagramUrl = (usuario) => `https://www.instagram.com/${usuario}/`

export const cedulasTexto = `Cédulas profesionales ${site.doctora.cedulas.join(' y ')}`
