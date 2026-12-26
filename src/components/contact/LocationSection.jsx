import LocationMap from './LocationMap'
import LocationPanel from './LocationPanel'

// En escritorio el panel va encima del mapa: pegado a la orilla hasta 1440px,
// donde el margen es tan angosto que el mapa se vería como una tira, y alineado
// al contenido de ahí en adelante. --mapa-cubierto va de la orilla izquierda al
// final del panel.
const LAYOUT =
  'relative bg-lila [--mapa-cubierto:0px] lg:[--mapa-cubierto:484px] min-[90rem]:[--mapa-cubierto:calc((100vw-1328px)/2+24px+500px)]'

export default function LocationSection() {
  return (
    <section aria-labelledby="como-llegar" className={LAYOUT}>
      <div className="min-[90rem]:contenido lg:pointer-events-none lg:relative lg:z-1">
        <LocationPanel />
      </div>
      <LocationMap />
    </section>
  )
}
