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
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesites. Después de revisarte te damos el precio, siempre antes de empezar.',
  },
  {
    question: '¿Me va a doler?',
    answer:
      'Usamos anestesia local en los tratamientos que la necesitan. Si algo te molesta, avísanos y paramos.',
  },
  {
    question: '¿Qué formas de pago aceptan?',
    answer: site.formasDePago,
  },
  {
    question: '¿Atienden niños?',
    answer: site.atencionNinos,
  },
]

/** Una pregunta sin respuesta (null) no se publica. */
export const faqs = all.filter(({ answer }) => answer)
