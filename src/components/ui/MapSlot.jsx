import { site } from '../../data/site'
import PhotoSlot from './PhotoSlot'

const SIZE = 'h-full min-h-[clamp(380px,46vw,680px)]'

/** Mapa del consultorio; sin `site.mapa` queda el espacio de color. */
export default function MapSlot() {
  if (!site.mapa) {
    return (
      <PhotoSlot label="Mapa de Google" className={`${SIZE} bg-lila-medio`} />
    )
  }
  return (
    <iframe
      src={site.mapa}
      title={`Mapa para llegar a ${site.nombre}`}
      loading="lazy"
      className={`${SIZE} w-full`}
    />
  )
}
