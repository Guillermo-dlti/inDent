import SimpleFooter from './SimpleFooter'

/** Página de un solo bloque de texto sobre fondo noche. */
export default function SimplePage({ title, children }) {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="franja-noche">
        <div className="contenido pt-18 pb-28">
          <h1 className="mb-6 text-[clamp(52px,7.4vw,106px)] leading-[0.94] text-balance">
            {title}
          </h1>
          <div className="max-w-[23em] text-[21px] leading-normal text-lila-texto">
            {children}
          </div>
        </div>
      </main>
      <SimpleFooter />
    </>
  )
}
