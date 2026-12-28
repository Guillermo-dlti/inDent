// Un dato por edad, de 0 a 12 años.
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
]

function ageLabel(age) {
  if (age === 0) return 'Bebé'
  return age === 1 ? '1 año' : `${age} años`
}

/** El índice es la edad. `message` es lo que se manda por WhatsApp. */
export const ages = TIPS.map((tip, age) => ({
  label: ageLabel(age),
  tip,
  message:
    age === 0
      ? 'Hola, mi bebé todavía no cumple un año y quiero agendarle una cita.'
      : `Hola, mi peque tiene ${ageLabel(age)} y quiero agendarle una cita.`,
}))

export const MAX_AGE = ages.length - 1
export const DEFAULT_AGE = 4
