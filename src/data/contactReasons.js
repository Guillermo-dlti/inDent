export const contactReasons = [
  {
    title: 'Es su primera visita',
    message: 'Hola, quiero agendar la primera visita de mi peque al dentista.',
    note: 'Dinos su edad y si ya le salieron dientes. Si algo te preocupa, cuéntanoslo también.',
  },
  {
    title: 'Le toca limpieza',
    message: 'Hola, quiero agendar una limpieza dental para mi peque.',
    note: 'Dinos su edad y qué días les acomodan, y te proponemos un horario.',
  },
  {
    title: 'Le duele una muela',
    message:
      'Hola, a mi peque le duele una muela y quisiera una cita lo antes posible.',
    note: 'Dinos también desde cuándo le duele. Si tiene fiebre o se le está hinchando la cara, no esperes la cita: ve a urgencias.',
  },
  {
    title: 'Se golpeó un diente',
    message: 'Hola, mi peque se golpeó un diente y necesito que lo revisen.',
    note: 'Llama de inmediato. Si se desmayó, vomita o no para de sangrar, ve a urgencias. Si se le salió un diente permanente, guárdalo en leche y no lo talles.',
  },
  {
    title: 'Le da miedo el dentista',
    message:
      'Hola, a mi peque le da miedo el dentista. ¿Cómo podemos preparar su visita?',
    note: 'Es muy común, y nos ayuda saberlo desde antes para ir a su ritmo. Cuéntanos qué es lo que más le asusta.',
  },
]

export const defaultReason = contactReasons[0]

/** Enlace que abre WhatsApp con el mensaje ya escrito. */
export function whatsappUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
