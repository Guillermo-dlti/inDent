import Closing from '../components/layout/Closing'
import FaqItem from '../components/ui/FaqItem'
import Piece from '../components/ui/Piece'
import ServiceItem from '../components/ui/ServiceItem'
import SplitSection from '../components/ui/SplitSection'
import { faqs } from '../data/faqs'
import { pages } from '../data/pages'
import { pageMeta } from '../data/seo'
import { services } from '../data/services'

export const meta = () => pageMeta(pages.servicios)

export default function Services() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <section className="franja-noche overflow-hidden">
          <div className="contenido relative pt-[clamp(120px,14vw,200px)] pb-22">
            <Piece
              name="magenta"
              loading="eager"
              className="absolute top-0 right-6 w-[42%] max-[481px]:-right-3 max-[481px]:w-[34%]"
            />
            <h1 className="relative mb-6 text-[clamp(56px,8.6vw,124px)] leading-[0.92]">
              Servicios
            </h1>
            <p className="relative max-w-[23em] text-[21px] leading-normal text-lila-claro">
              No hace falta que sepas cuál necesita tu peque. Cuéntanos qué le
              pasa y lo vemos en la revisión.
            </p>
          </div>
        </section>
        <section className="contenido pt-24 pb-18">
          {services.map(({ id, name, description, goodFor }) => (
            <ServiceItem
              key={id}
              id={id}
              name={name}
              description={description}
              goodFor={goodFor}
            />
          ))}
        </section>
        <SplitSection
          title="Lo que más preguntan mamás y papás"
          className="bg-lila py-28"
        >
          {faqs.map(({ question, answer }, i) => (
            <FaqItem
              key={question}
              question={question}
              answer={answer}
              open={i === 0}
            />
          ))}
        </SplitSection>
      </main>
      <Closing
        title="¿No sabes cuál necesita? Llámanos"
        piece="aqua"
        pieceClassName="top-0 right-[5%] w-1/4 rotate-10"
      />
    </>
  )
}
