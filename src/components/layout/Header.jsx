import { Link, NavLink } from 'react-router'
import logo from '../../assets/logo-blanco.png'
import { site } from '../../data/site'

const LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/doctora', label: 'La doctora' },
  { to: '/contacto', label: 'Contacto' },
]

// Menú fijo. El `top` negativo esconde al bajar lo que no hace falta: en celular
// la fila del logo (76px, menos 4 que dejan lugar al contorno del foco) y desde
// 640px parte del margen superior.
export default function Header() {
  return (
    <header className="franja-noche sticky -top-18 z-20 sm:-top-4">
      <div className="contenido pt-4 pb-1 sm:flex sm:items-center sm:justify-between sm:gap-x-8 sm:pt-8 sm:pb-4">
        <Link
          to="/"
          aria-label={`${site.nombre}, ir al inicio`}
          className="mb-[9px] block w-[146px] sm:mb-0 sm:w-40"
        >
          <img
            src={logo}
            alt={`${site.nombre}, ${site.lema}`}
            width="918"
            height="321"
            className="h-auto w-full"
          />
        </Link>
        <nav
          aria-label="Principal"
          className="flex justify-between text-[17px] font-medium sm:gap-x-8 sm:text-[18px]"
        >
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="py-[11px] whitespace-nowrap max-sm:outline-offset-1 text-white hover:text-aqua-claro aria-[current=page]:shadow-[inset_0_-2px_0_var(--color-aqua)]"
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
