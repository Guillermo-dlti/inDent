import { photos } from '../../data/photos'
import { oPendiente, site } from '../../data/site'
import PhotoSlot from '../ui/PhotoSlot'
import Piece from '../ui/Piece'
import TextLink from '../ui/TextLink'

const { nombre, universidad, especialidad, cedula } = site.doctora

const studies =
  universidad || especialidad
    ? `${oPendiente(universidad, 'UNIVERSIDAD')}, ${oPendiente(especialidad, 'ESPECIALIDAD')}`
    : '[UNIVERSIDAD Y ESPECIALIDAD]'

export default function DoctorIntro() {
  return (
    <section className="relative z-1 flex flex-wrap items-stretch bg-lila">
      <div className="relative min-w-0 flex-[1.25_1_340px]">
        <PhotoSlot
          photo={photos.doctoraConPacienteInicio}
          label="Foto grande de la doctora con un paciente"
          className="h-full min-h-[clamp(420px,52vw,760px)] bg-lila-medio"
        />
        <Piece
          name="violeta"
          className="absolute right-[-9%] bottom-[-7%] w-[27%] rotate-14"
        />
      </div>
      <div className="flex min-w-0 flex-[1_1_340px] flex-col items-start justify-center py-22 pr-[clamp(24px,5vw,80px)] pl-[clamp(24px,9vw,136px)]">
        <h2 className="mb-6 text-[clamp(40px,4.2vw,60px)] leading-none">
          Te atiende la doctora {oPendiente(nombre, 'NOMBRE')}
        </h2>
        <p className="mb-5 text-[20px]">
          Antes de empezar te explica qué encontró, qué opciones tienes y
          cuánto cuesta cada una. Tú decides con calma.
        </p>
        <p className="mb-7">
          {studies}
          <br />
          Cédula profesional {oPendiente(cedula, 'NÚMERO')}
        </p>
        <TextLink to="/doctora">Conoce a la doctora</TextLink>
      </div>
    </section>
  )
}
