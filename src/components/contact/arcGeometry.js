import { LAST_OPTION } from '../../data/ages'

// Medidas del dibujo: un viewBox de 1000 x 500 con los dientes sobre una elipse.
export const ARC_WIDTH = 1000
export const ARC_HEIGHT = 500
const CENTER = { x: 500, y: 470 }
const RADIUS = { x: 420, y: 370 }
// El 0 queda a 172 grados y el último diente a 8.
const START = 172
const SWEEP = 164

// Sin tantos decimales, el HTML prerenderizado y el navegador siempre coinciden.
const round = (value) => Math.round(value * 100) / 100

/** Centro y giro del diente de una opción. */
export function toothPlace(index) {
  const degrees = START - (index * SWEEP) / LAST_OPTION
  const radians = (degrees * Math.PI) / 180
  return {
    x: round(CENTER.x + RADIUS.x * Math.cos(radians)),
    y: round(CENTER.y - RADIUS.y * Math.sin(radians)),
    angle: round(90 - degrees),
  }
}

/** Opción más cercana a un punto del dibujo. */
export function optionAt(x, y) {
  const dx = x - CENTER.x
  const dy = CENTER.y - y
  let degrees = dx < 0 ? 180 : 0
  if (dy > 0) {
    degrees = (Math.atan2(dy / RADIUS.y, dx / RADIUS.x) * 180) / Math.PI
  }
  const index = Math.round(((START - degrees) / SWEEP) * LAST_OPTION)
  return Math.max(0, Math.min(LAST_OPTION, index))
}
