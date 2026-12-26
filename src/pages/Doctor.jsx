import PhotoSlot from '../components/ui/PhotoSlot'
import Piece from '../components/ui/Piece'
import { photos } from '../data/photos'
import { oPendiente, site } from '../data/site'

const { nombre, especialidad, cedula } = site.doctora

export default function Doctor() {
  return (
    <main id="contenido" tabIndex={-1}>
      <section className="franja-noche">
        <div className="contenido flex flex-wrap items-end gap-x-16 gap-y-12 pt-14">
          <div className="min-w-0 flex-[1_1_340px] pb-18">
            <h1 className="mb-6 text-[clamp(54px,7vw,102px)] leading-[0.94]">
              Dra. {oPendiente(nombre, 'NOMBRE')}
            </h1>
            <p className="text-[21px] leading-normal text-lila-texto">
              {oPendiente(especialidad, 'ESPECIALIDAD')}
              <br />
              Cédula profesional {oPendiente(cedula, 'NÚMERO')}
            </p>
          </div>
          <div className="relative z-1 -mb-30 min-w-0 flex-[1_1_340px]">
            <PhotoSlot
              photo={photos.retratoDoctora}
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
    </main>
  )
}
