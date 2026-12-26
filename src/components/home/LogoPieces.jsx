import Piece from '../ui/Piece'

// `shift` (px) y `tilt` (grados) son lo que se mueve y gira cada pieza cuando
// el mouse llega a la orilla de la portada.
const LAYERS = [
  {
    name: 'violeta',
    position: 'left-[0.95%] top-[14.6%] w-[49.8%]',
    entrance: 'motion-safe:animate-llega-violeta',
    shift: -16,
    tilt: -1.5,
  },
  {
    name: 'magenta',
    position: 'left-[31.4%] top-[1.2%] w-[67.6%]',
    entrance: 'motion-safe:animate-llega-magenta',
    shift: 22,
    tilt: 1.5,
  },
  {
    name: 'aqua',
    position: 'left-[35.6%] top-[70.7%] w-[23.5%]',
    entrance: 'motion-safe:animate-llega-aqua',
    shift: -34,
    tilt: -4,
  },
  {
    name: 'lila',
    position: 'left-[65.7%] top-[53.4%] w-[25.1%]',
    entrance: 'motion-safe:animate-llega-lila',
    shift: 38,
    tilt: 4,
  },
]

/** El logo en volumen. La portada define --x y --y, de -1 a 1, con el mouse. */
export default function LogoPieces() {
  return (
    <div
      role="img"
      aria-label="Las cuatro piezas del logo de inDent, en volumen"
      className="relative aspect-[315/335] w-full"
    >
      {LAYERS.map(({ name, position, entrance, shift, tilt }) => (
        <div
          key={name}
          className={`absolute transition-transform duration-500 ease-pieza motion-reduce:transform-none! motion-reduce:transition-none ${position}`}
          style={{
            transform: `translate(calc(var(--x, 0) * ${shift}px), calc(var(--y, 0) * ${shift}px)) rotate(calc(var(--x, 0) * ${tilt}deg))`,
          }}
        >
          <Piece name={name} loading="eager" className={`w-full ${entrance}`} />
        </div>
      ))}
    </div>
  )
}
