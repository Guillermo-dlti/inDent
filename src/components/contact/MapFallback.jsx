import { colonia } from '../../data/location'
import { site } from '../../data/site'
import MapPin from './MapPin'

const PIN_HEIGHT = 170

/** Lo que se ve si el mapa no carga: la pieza y la dirección sobre lila. */
export default function MapFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pr-6 pl-[calc(var(--mapa-cubierto)+24px)] text-center">
      <div style={{ paddingTop: PIN_HEIGHT }}>
        <MapPin height={PIN_HEIGHT} />
      </div>
      <p className="mt-6 font-titulo text-[28px] leading-[1.1] font-medium">
        {site.direccion.calle}
      </p>
      <p className="mt-2 max-w-[22em]">{colonia}</p>
    </div>
  )
}
