import SimplePage from '../components/layout/SimplePage'
import { pages } from '../data/pages'
import { pageMeta } from '../data/seo'

export const meta = () => pageMeta(pages.aviso)

export default function Privacy() {
  return (
    <SimplePage title="Aviso de privacidad">
      <p>[TEXTO PENDIENTE]</p>
    </SimplePage>
  )
}
