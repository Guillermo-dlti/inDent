export const contactReasons = [
  {
    title: 'Me duele una muela',
    message: 'Hola, me duele una muela y quisiera una cita lo antes posible.',
    note: 'Dinos también desde cuándo te duele. Si tienes fiebre o se te está hinchando la cara, no esperes la cita: ve a urgencias.',
  },
  {
    title: 'Quiero una limpieza',
    message: 'Hola, quiero agendar una limpieza dental.',
    note: 'Dinos qué días te acomodan y te proponemos un horario.',
  },
  {
    title: 'Quiero mejorar mi sonrisa',
    message: 'Hola, me gustaría una valoración para mejorar mi sonrisa.',
    note: 'Cuéntanos qué te gustaría cambiar: el color, la forma o la posición.',
  },
  {
    title: 'Hace mucho que no voy',
    message: 'Hola, hace tiempo que no voy al dentista y quiero una revisión.',
    note: 'No te vamos a regañar. Empezamos con una revisión y vamos por partes.',
  },
  {
    title: 'Me da miedo el dentista',
    message:
      'Hola, me pone nervioso ir al dentista. ¿Puedo ir primero a platicar?',
    note: 'Es muy común, y nos ayuda saberlo desde antes para ir a tu ritmo.',
  },
]

export const defaultReason = contactReasons[1]

/** Enlace que abre WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
