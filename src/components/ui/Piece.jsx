import aqua from '../../assets/pieza-aqua.webp'
import lila from '../../assets/pieza-lila.webp'
import magenta from '../../assets/pieza-magenta.webp'
import violeta from '../../assets/pieza-violeta.webp'

const PIECES = {
  aqua: { src: aqua, width: 592, height: 760 },
  lila: { src: lila, width: 553, height: 1043 },
  magenta: { src: magenta, width: 1107, height: 1305 },
  violeta: { src: violeta, width: 816, height: 1003 },
}

/** Pieza del logo en volumen. Es decorativa, por eso lleva alt vacío. */
export default function Piece({
  name,
  className = '',
  loading = 'lazy',
  style,
}) {
  return (
    <img
      {...PIECES[name]}
      alt=""
      loading={loading}
      style={style}
      className={`pointer-events-none ${className}`}
    />
  )
}
