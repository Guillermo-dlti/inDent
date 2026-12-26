import Piece from '../components/ui/Piece'

export default function Services() {
  return (
    <main id="contenido" tabIndex={-1}>
      <section className="franja-noche overflow-hidden">
        <div className="contenido relative pt-[clamp(120px,14vw,200px)] pb-22">
          <Piece
            name="magenta"
            loading="eager"
            className="absolute top-0 right-6 w-[42%]"
          />
          <h1 className="relative mb-6 text-[clamp(56px,8.6vw,124px)] leading-[0.92]">
            Servicios
          </h1>
          <p className="relative max-w-[23em] text-[21px] leading-normal text-lila-claro">
            No hace falta que sepas cuál necesitas. Cuéntanos qué te pasa y lo
            vemos en la revisión.
          </p>
        </div>
      </section>
    </main>
  )
}
