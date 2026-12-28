import { cedulasTexto } from '../../data/contactInfo'
import { education } from '../../data/education'
import { photos } from '../../data/photos'
import { site } from '../../data/site'
import PhotoSlot from '../ui/PhotoSlot'
import Piece from '../ui/Piece'
import TextLink from '../ui/TextLink'

const { nombre, especialidad } = site.doctora
const [licenciatura] = education

export default function DoctorIntro() {
  return (
    <section className="relative z-1 flex flex-wrap items-stretch bg-lila">
      <div className="relative min-w-0 flex-[1.25_1_340px]">
        <PhotoSlot
          photo={photos.doctoraGuantes}
          className="h-full min-h-[clamp(420px,52vw,760px)] overflow-hidden bg-lila-medio"
          imgClassName="origin-bottom scale-115 min-[600px]:max-lg:scale-100 min-[680px]:max-lg:object-[35%_100%]!"
        />
        <Piece
          name="violeta"
          className="absolute right-[-9%] bottom-[-7%] w-[27%] rotate-14"
        />
      </div>
      <div className="flex min-w-0 flex-[1_1_340px] flex-col items-start justify-center py-22 pr-[clamp(24px,5vw,80px)] pl-[clamp(24px,9vw,136px)]">
        <h2 className="mb-6 text-[clamp(40px,4.2vw,60px)] leading-none">
          Los atiende la Dra. {nombre}
        </h2>
        <p className="mb-5 text-[20px]">
          Antes de empezar te explica qué encontró, qué opciones hay y cuánto
          cuesta cada una. A tu peque se lo cuenta con palabras que entiende.
        </p>
        <p className="mb-7">
          {especialidad}
          <br />
          {licenciatura.title}, {licenciatura.school}
          <br />
          {cedulasTexto}
        </p>
        <TextLink to="/doctora">Conoce a la doctora</TextLink>
      </div>
    </section>
  )
}
