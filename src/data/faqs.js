import { site } from './site'

const horario = site.horario
  .filter(({ abre }) => abre)
  .map(({ dias, abre, cierra }) => `${dias.toLowerCase()} de ${abre} a ${cierra}`)
  .join(' y ')

const all = [
  {
    question: '¿Cómo agendo una cita?',
    answer: `Llámanos al ${site.telefono} en el horario del consultorio: ${horario}.`,
  },
  {
    question: '¿A qué edad es la primera visita?',
    answer:
      'Cuando le sale el primer diente o, a más tardar, al cumplir un año.',
  },
  {
    question: '¿Qué pasa si llora o le da miedo?',
    answer:
      'Es muy común y no pasa nada. Vamos a su ritmo: le explicamos cada paso con palabras que entiende y, si necesita una pausa, paramos.',
  },
  {
    question: '¿Le va a doler?',
    answer:
      'Usamos anestesia local en los tratamientos que la necesitan. Si algo le molesta, nos avisa y paramos.',
  },
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesite. Después de la revisión te damos el precio, siempre antes de empezar.',
  },
  {
    question: '¿Qué formas de pago aceptan?',
    answer: site.formasDePago,
  },
]

/** Una pregunta sin respuesta (null) no se publica. */
export const faqs = all.filter(({ answer }) => answer)
