import LocationSection from '../components/location/LocationSection'
import SimpleFooter from '../components/layout/SimpleFooter'
import MessageBuilder from '../components/ui/MessageBuilder'
import Piece from '../components/ui/Piece'
import { pages } from '../data/pages'
import { pageMeta } from '../data/seo'

export const meta = () => pageMeta(pages.contacto)

export default function Contact() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <section className="franja-noche relative overflow-hidden">
          <Piece
            name="lila"
            loading="eager"
            className="absolute right-[-3%] bottom-[calc(-9%-8px)] w-[19%] rotate-16 max-sm:bottom-[calc(-9%-13px)]"
          />
          <div className="contenido relative pt-18 pb-28">
            <h1 className="mb-14 text-[clamp(52px,7.4vw,106px)] leading-[0.94] text-balance">
              ¿Qué te trae por aquí?
            </h1>
            <MessageBuilder />
          </div>
        </section>
        <LocationSection
          title="Cómo llegar"
          fields={[
            'consultorio',
            'colonia',
            'referencia',
            'horario',
            'telefono',
            'instagram',
            'estacionamiento',
          ]}
        />
      </main>
      <SimpleFooter />
    </>
  )
}
