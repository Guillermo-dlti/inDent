import { Link } from 'react-router'
import SimplePage from '../components/layout/SimplePage'
import Button from '../components/ui/Button'
import { noindex } from '../data/seo'
import { site } from '../data/site'

export const meta = () => [
  { title: `Página no encontrada | ${site.nombre}` },
  noindex,
]

export default function NotFound() {
  return (
    <SimplePage title="No encontramos esta página">
      <p className="mb-9">
        Puede que la dirección haya cambiado o esté mal escrita.
      </p>
      <Button as={Link} to="/">
        Ir al inicio
      </Button>
    </SimplePage>
  )
}
