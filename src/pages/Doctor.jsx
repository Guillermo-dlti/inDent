import Closing from '../components/layout/Closing'
import PhotoSlot from '../components/ui/PhotoSlot'
import Piece from '../components/ui/Piece'
import SplitSection from '../components/ui/SplitSection'
import { cedulasTexto, instagramUrl } from '../data/contactInfo'
import { education } from '../data/education'
import { pages } from '../data/pages'
import { photos } from '../data/photos'
import { pageMeta } from '../data/seo'
import { oPendiente, site } from '../data/site'

export const meta = () => pageMeta(pages.doctora)

const { nombre, especialidad, instagram, presentacion } = site.doctora

export default function Doctor() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <section className="franja-noche">
          <div className="contenido flex flex-wrap items-end gap-x-16 gap-y-12 pt-14">
            <div className="min-w-0 flex-[1_1_340px] pb-18">
              <h1 className="mb-6 text-[clamp(54px,7vw,102px)] leading-[0.94]">
                Dra. {nombre}
              </h1>
              <p className="text-[21px] leading-normal text-lila-texto">
                {especialidad}
                <br />
                {cedulasTexto}
                <br />
                Instagram{' '}
                <a
                  href={instagramUrl(instagram)}
                  target="_blank"
                  rel="noopener"
                  className="text-white underline underline-offset-4 hover:text-white"
                >
                  @{instagram}
                </a>
              </p>
            </div>
            <div className="relative z-1 -mb-30 min-w-0 flex-[1_1_340px]">
              <PhotoSlot
                photo={photos.doctoraRetrato}
                loading="eager"
                fetchPriority="high"
                label="Retrato de la doctora"
                className="aspect-5/6 bg-lila-medio"
              />
              <Piece
                name="violeta"
                loading="eager"
                className="absolute bottom-[-8%] left-[-17%] w-[36%] -rotate-10"
              />
            </div>
          </div>
        </section>
        <SplitSection
          title="Primero te explica, después decides tú"
          className="pt-58 pb-30 text-[21px]"
        >
          <p className="mb-5">
            Antes de tocar un diente te cuenta qué encontró, qué opciones hay y
            cuánto cuesta cada una. Si algo puede esperar, también te lo dice.
          </p>
          <p className="mb-5">
            A tu peque le habla con palabras que entiende y va a su ritmo.
          </p>
          <p>
            {oPendiente(
              presentacion,
              'Aquí van tres o cuatro líneas escritas por ella: por qué eligió esta profesión y cómo le gusta tratar a los niños.',
            )}
          </p>
        </SplitSection>
        <SplitSection title="Formación" className="bg-lila py-26">
          <ul className="grid gap-6 text-[21px] leading-[1.4]">
            {education.map(({ year, title, school }) => (
              <li key={title}>
                {year && (
                  <span className="block font-semibold text-morado">{year}</span>
                )}
                {title}, {oPendiente(school, 'UNIVERSIDAD')}
              </li>
            ))}
          </ul>
        </SplitSection>
        <section aria-label="Fotos" className="flex flex-wrap bg-aqua">
          <div className="min-w-0 flex-[1.7_1_320px]">
            <PhotoSlot
              photo={photos.doctoraAbrazo}
              label="La doctora con un paciente"
              className="h-[clamp(280px,40vw,620px)] bg-aqua-foto"
            />
          </div>
          <div className="min-w-0 flex-[1_1_320px]">
            <PhotoSlot
              photo={photos.detalleConsultorio}
              label="Detalle del consultorio"
              className="h-[clamp(280px,40vw,620px)] bg-aqua-foto-medio"
            />
          </div>
        </section>
      </main>
      <Closing
        title="Ven a conocerla"
        piece="violeta"
        pieceClassName="top-[-12%] right-[4%] w-[34%] rotate-12"
      />
    </>
  )
}
