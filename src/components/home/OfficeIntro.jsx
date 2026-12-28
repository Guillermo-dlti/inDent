import { photos } from '../../data/photos'
import PhotoSlot from '../ui/PhotoSlot'
import Piece from '../ui/Piece'

export default function OfficeIntro() {
  return (
    <section className="bg-aqua">
      <div className="contenido flex flex-wrap items-center gap-x-22 gap-y-12 py-28">
        <div className="min-w-0 flex-[1_1_320px]">
          <h2 className="mb-5 text-[clamp(40px,4.2vw,60px)] leading-none text-balance">
            Conoce el consultorio antes de venir
          </h2>
          <p className="max-w-[24em] text-[20px]">
            Enséñale a tu peque dónde va a ser su cita, para que el primer día
            ya le resulte familiar.
          </p>
        </div>
        <div className="relative min-w-0 flex-[1.7_1_340px]">
          <PhotoSlot
            photo={photos.consultorio}
            label="Foto del consultorio"
            className="aspect-3/2 bg-aqua-foto"
          />
          <Piece
            name="lila"
            className="absolute bottom-[-13%] left-[-7%] w-[15%] -rotate-12"
          />
        </div>
      </div>
    </section>
  )
}
