import { googleMapsUrl, wazeUrl } from '../../data/location'
import { site } from '../../data/site'
import ContactDetails from '../layout/ContactDetails'
import Button from '../ui/Button'
import CopyAddress from './CopyAddress'
import { actionLink } from './actionLink'

export default function LocationPanel() {
  return (
    <div className="franja-noche px-6 pt-18 pb-16 lg:pointer-events-auto lg:flex lg:min-h-[clamp(520px,52vw,720px)] lg:w-[484px] lg:flex-col lg:justify-center lg:py-10 min-[90rem]:w-[500px] min-[90rem]:px-10">
      <h2 id="como-llegar" className="mb-4 text-[28px] leading-none">
        Cómo llegar
      </h2>
      <p className="mb-8 font-titulo text-[50px] leading-[0.98] font-medium tracking-[-0.025em]">
        {site.direccion.calle}
      </p>
      <ContactDetails
        fields={[
          'consultorio',
          'colonia',
          'referencia',
          'horario',
          'telefono',
          'instagram',
          'estacionamiento',
        ]}
        className="mb-9 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-8 gap-y-4 text-[17px] leading-[1.4]"
      />
      <div>
        <Button as="a" href={googleMapsUrl} target="_blank" rel="noopener">
          Abrir en Google Maps
        </Button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-7">
        <a
          href={wazeUrl}
          target="_blank"
          rel="noopener"
          className={actionLink}
        >
          Abrir en Waze
        </a>
        <CopyAddress />
      </div>
    </div>
  )
}
