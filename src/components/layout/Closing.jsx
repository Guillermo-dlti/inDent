import { Link } from 'react-router'
import Button from '../ui/Button'
import Piece from '../ui/Piece'
import ContactDetails from './ContactDetails'
import PrivacyLink from './PrivacyLink'

/** Cierre de página: invitación a agendar y pie, con una pieza que cruza ambos. */
export default function Closing({ title, piece, pieceClassName }) {
  return (
    <div className="franja-noche relative overflow-hidden">
      <Piece name={piece} className={`absolute ${pieceClassName}`} />
      <section
        aria-labelledby="cierre"
        className="contenido relative pt-32 pb-22"
      >
        <h2
          id="cierre"
          className="mb-10 max-w-[8.6em] text-[clamp(48px,6.2vw,90px)] leading-[0.97]"
        >
          {title}
        </h2>
        <Button as={Link} to="/contacto">
          Agendar cita
        </Button>
      </section>
      <footer className="contenido relative pt-8 pb-10">
        <ContactDetails
          fields={['direccion', 'horario', 'telefono']}
          className="grid max-w-[860px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-10 gap-y-7"
        />
        <p className="mt-9">
          <PrivacyLink />
        </p>
      </footer>
    </div>
  )
}
