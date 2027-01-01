import { Link } from 'react-router'
import Button from '../ui/Button'
import LogoPieces from './LogoPieces'

function movePieces(element, x, y) {
  element.style.setProperty('--x', x)
  element.style.setProperty('--y', y)
}

function handleMouseMove({ currentTarget, clientX, clientY }) {
  const { left, top, width, height } = currentTarget.getBoundingClientRect()
  movePieces(
    currentTarget,
    ((clientX - left) / width) * 2 - 1,
    ((clientY - top) / height) * 2 - 1,
  )
}

export default function HomeHero() {
  return (
    <section
      className="franja-noche"
      onMouseMove={handleMouseMove}
      onMouseLeave={({ currentTarget }) => movePieces(currentTarget, 0, 0)}
    >
      <div className="contenido flex flex-wrap items-center gap-y-6 pt-5 pb-18">
        <div className="relative z-1 min-w-0 flex-[1_1_340px]">
          <h1 className="mb-7 text-[clamp(48px,7vw,92px)] leading-[0.95] tracking-[-0.028em]">
            Tú sonríe, <br />
            yo me encargo del&nbsp;resto
          </h1>
          <p className="mb-9 max-w-[22em] text-[21px] leading-normal text-lila-texto">
            Odontopediatría en Guadalajara con la Dra. Gladys de la Torre, para
            bebés y niños.
          </p>
          <Button as={Link} to="/contacto">
            Agendar cita
          </Button>
        </div>
        <div className="min-w-0 flex-[1.2_1_340px]">
          <LogoPieces />
        </div>
      </div>
    </section>
  )
}
