import consultorio from '../assets/fotos/consultorio.webp'
import doctoraAbrazo from '../assets/fotos/doctora-abrazo.webp'
import doctoraGuantes from '../assets/fotos/doctora-guantes.webp'
import doctoraRetrato from '../assets/fotos/doctora-retrato.webp'

// Fotos del sitio, con el tamaño real de cada archivo. objectPosition indica
// qué parte se conserva cuando el espacio recorta la foto.
export const photos = {
  doctoraGuantes: {
    src: doctoraGuantes,
    alt: 'La Dra. Gladys sonríe mientras se pone los guantes',
    width: 1280,
    height: 1280,
    style: { objectPosition: '50% 35%' },
  },
  consultorio: {
    src: consultorio,
    alt: 'Sillón dental del consultorio, con repisas de muñecos y plantas',
    width: 382,
    height: 510,
  },
  doctoraRetrato: {
    src: doctoraRetrato,
    alt: 'La Dra. Gladys de la Torre sonríe con los brazos cruzados',
    width: 1280,
    height: 1599,
    style: { objectPosition: '50% 20%' },
  },
  doctoraAbrazo: {
    src: doctoraAbrazo,
    alt: 'La Dra. Gladys levanta el pulgar mientras un paciente la abraza',
    width: 1440,
    height: 815,
    style: { objectPosition: '70% 50%' },
  },
  detalleConsultorio: null,
}
