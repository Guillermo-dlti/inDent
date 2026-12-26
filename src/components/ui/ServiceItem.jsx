/** Tratamiento con ancla propia (`id`) en la página de servicios. */
export default function ServiceItem({ id, name, description, goodFor }) {
  return (
    <article
      id={id}
      className="flex flex-wrap gap-x-18 gap-y-4 border-t border-lila-linea pt-11 pb-12"
    >
      <h2 className="min-w-0 flex-[1_1_320px] text-[clamp(34px,3.6vw,52px)] leading-[1.02]">
        {name}
      </h2>
      <div className="min-w-0 flex-[1.25_1_340px]">
        <p className="mb-3.5 text-[21px] leading-normal">{description}</p>
        <p className="text-tinta-suave">
          <strong className="font-semibold text-morado">Te conviene si</strong>{' '}
          {goodFor}
        </p>
      </div>
    </article>
  )
}
