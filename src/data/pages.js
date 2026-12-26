import { site } from './site'

// Páginas que se prerenderizan, con su título y descripción.
export const pages = {
  inicio: {
    path: '/',
    title: `${site.nombre}, ${site.lema}`,
    description:
      'Odontología integral con atención personalizada, para que te sientas en confianza desde la primera visita.',
  },
  servicios: {
    path: '/servicios',
    title: `Servicios | ${site.nombre}`,
    description:
      'Limpieza dental, resinas, blanqueamiento, ortodoncia, diseño de sonrisa y rehabilitación oral. Cuéntanos qué te pasa y lo vemos en la revisión.',
  },
  doctora: {
    path: '/doctora',
    title: `La doctora | ${site.nombre}`,
    description:
      'Conoce a la doctora: te cuenta qué encontró, qué opciones tienes y cuánto cuesta cada una. Después decides tú.',
  },
  contacto: {
    path: '/contacto',
    title: `Contacto | ${site.nombre}`,
    description:
      'Dinos qué te trae por aquí y agenda tu cita por WhatsApp. Consulta también cómo llegar.',
  },
  aviso: {
    path: '/aviso-de-privacidad',
    title: `Aviso de privacidad | ${site.nombre}`,
    description: `Aviso de privacidad de ${site.nombre}, ${site.lema}.`,
  },
}
