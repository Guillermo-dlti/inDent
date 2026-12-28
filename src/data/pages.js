import { site } from './site'

// Páginas que se prerenderizan, con su título y descripción.
export const pages = {
  inicio: {
    path: '/',
    title: `${site.nombre} | Odontopediatra en Guadalajara`,
    description:
      'La Dra. Gladys de la Torre es odontopediatra en Guadalajara y atiende a bebés y niños desde su primer diente. Consultorio en la colonia Monraz.',
  },
  servicios: {
    path: '/servicios',
    title: `Dentista para niños en Guadalajara | ${site.nombre}`,
    description:
      'Primera visita, limpieza, selladores, caries, pulpotomía y hábitos, con una odontopediatra en Guadalajara. Cuéntanos qué le pasa a tu peque.',
  },
  doctora: {
    path: '/doctora',
    title: `Dra. Gladys de la Torre, odontopediatra | ${site.nombre}`,
    description:
      'Conoce a la Dra. Gladys de la Torre, odontopediatra en Guadalajara: su formación y cómo atiende a los niños.',
  },
  contacto: {
    path: '/contacto',
    title: `Citas y ubicación | ${site.nombre}`,
    description:
      'Agenda por WhatsApp o teléfono una cita para tu peque con una odontopediatra en Guadalajara. Consulta el horario y cómo llegar.',
  },
  aviso: {
    path: '/aviso-de-privacidad',
    title: `Aviso de privacidad | ${site.nombre}`,
    description: `Aviso de privacidad de ${site.nombre}, ${site.lema}.`,
  },
}
