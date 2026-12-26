import { site } from '../../data/site'
import PrivacyLink from './PrivacyLink'

export default function SimpleFooter() {
  return (
    <footer className="franja-noche">
      <div className="contenido flex flex-wrap justify-between gap-4 py-9">
        <span>
          {site.nombre}, {site.lema}
        </span>
        <PrivacyLink />
      </div>
    </footer>
  )
}
