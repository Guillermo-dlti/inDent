import { Link } from 'react-router'
import { services } from '../../data/services'
import TextLink from '../ui/TextLink'

export default function ServicesSummary() {
  return (
    <section className="contenido flex flex-wrap gap-x-24 gap-y-12 py-32">
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className="mb-7 text-[clamp(42px,5vw,72px)] leading-none text-balance">
          De una limpieza a una sonrisa nueva
        </h2>
        <TextLink to="/servicios">Ver qué incluye cada uno</TextLink>
      </div>
      <div className="grid min-w-0 flex-[1.5_1_340px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-14 gap-y-11">
        {services.map(({ id, name, summary }) => (
          <div key={id}>
            <h3 className="mb-2 text-[28px] leading-[1.15]">
              <Link
                to={`/servicios#${id}`}
                className="text-noche hover:text-morado"
              >
                {name}
              </Link>
            </h3>
            <p className="text-tinta-suave">{summary}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
