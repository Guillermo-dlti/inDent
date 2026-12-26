import { oPendiente, site } from './site'

export const faqs = [
  {
    question: '¿Cómo agendo una cita?',
    answer:
      'Escríbenos por WhatsApp y dinos qué necesitas. Te confirmamos el día y la hora por ahí mismo.',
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
    answer: oPendiente(site.formasDePago, 'FORMAS DE PAGO'),
  },
  {
    question: '¿Atienden niños?',
    answer: oPendiente(site.atencionNinos, 'POR CONFIRMAR'),
  },
]
