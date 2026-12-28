import { Link, NavLink } from 'react-router'
import logo from '../../assets/logo-blanco.png'
import { site } from '../../data/site'

const LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/doctora', label: 'La doctora' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Header() {
  return (
    <header className="franja-noche">
      <div className="contenido relative z-2 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-8">
        <Link to="/" aria-label={`${site.nombre}, ir al inicio`}>
          <img
            src={logo}
            alt={`${site.nombre}, ${site.lema}`}
            width="918"
            height="321"
            className="w-40"
          />
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap gap-x-8 font-medium">
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="py-[11px] text-white hover:text-aqua-claro aria-[current=page]:shadow-[inset_0_-2px_0_var(--color-aqua)]"
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
