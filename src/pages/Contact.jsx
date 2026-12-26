import ContactDetails from '../components/layout/ContactDetails'
import SimpleFooter from '../components/layout/SimpleFooter'
import MapSlot from '../components/ui/MapSlot'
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
        <section className="flex flex-wrap bg-lila">
          <div className="min-w-0 flex-[1_1_340px] py-24 pr-[clamp(24px,5vw,72px)] pl-[max(24px,calc((100vw-1328px)/2+24px))]">
            <h2 className="mb-9 text-[clamp(40px,4.6vw,66px)] leading-none">
              Cómo llegar
            </h2>
            <ContactDetails
              fields={[
                'direccion',
                'horario',
                'telefono',
                'instagram',
                'estacionamiento',
              ]}
              className="grid gap-5.5"
            />
          </div>
          <div className="min-w-0 flex-[1.5_1_340px]">
            <MapSlot />
          </div>
        </section>
      </main>
      <SimpleFooter />
    </>
  )
}
