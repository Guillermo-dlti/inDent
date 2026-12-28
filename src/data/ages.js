// Un dato por opción: de 0 a 12 años y, al final, más de 12.
const TIPS = [
  'Antes del primer diente también se limpia: pásale una gasa húmeda por las encías.',
  'Ya le toca su primera visita, aunque tenga poquitos dientes.',
  'Le están saliendo las muelas de leche. Cepíllaselas tú, mañana y noche.',
  'Ya tiene casi todos sus dientes de leche. En total son 20.',
  'Ya quiere cepillarse solito, pero todavía necesita que le ayudes.',
  'Falta poco para que se le afloje el primer diente.',
  'Le salen sus primeras muelas permanentes. Pregúntanos por los selladores.',
  'Está cambiando los dientes de enfrente.',
  'Ya casi completa sus dientes permanentes de enfrente.',
  'Buen momento para revisar cómo está mordiendo.',
  'Empieza a cambiar colmillos y muelas de leche.',
  'Le quedan pocos dientes de leche.',
  'Le salen sus segundas muelas permanentes.',
  'Ya tiene casi todos sus dientes permanentes. Las muelas del juicio salen después.',
]

/** Textos de cada edad: el número en el diente y la edad completa. */
function ageOption(age) {
  const label = age === 1 ? '1 año' : `${age} años`
  return {
    tooth: String(age),
    label,
    spoken: label,
    message: `Hola, mi peque tiene ${label} y quiero agendarle una cita.`,
  }
}

const BABY = {
  tooth: '0',
  label: 'Bebé',
  spoken: 'Bebé',
  message:
    'Hola, mi bebé todavía no cumple un año y quiero agendarle una cita.',
}

const OVER_12 = {
  tooth: '+12',
  label: 'Más de 12',
  spoken: 'Más de 12 años',
  message: 'Hola, mi peque tiene más de 12 años y quiero agendarle una cita.',
}

/**
 * Opciones del arco, en orden. El índice es la posición, no siempre la edad.
 * `tooth` va en el diente, `label` en grande, `spoken` es para el lector de
 * pantalla y `message` se manda por WhatsApp.
 */
export const ageOptions = TIPS.map((tip, index) => {
  if (index === 0) return { ...BABY, tip }
  if (index === TIPS.length - 1) return { ...OVER_12, tip }
  return { ...ageOption(index), tip }
})

export const LAST_OPTION = ageOptions.length - 1
/** 4 años. */
export const DEFAULT_OPTION = 4
