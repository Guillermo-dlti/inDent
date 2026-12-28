import AgeSection from '../components/contact/AgeSection'
import EmergencyBand from '../components/contact/EmergencyBand'
import LocationSection from '../components/location/LocationSection'
import SimpleFooter from '../components/layout/SimpleFooter'
import { pages } from '../data/pages'
import { pageMeta } from '../data/seo'

export const meta = () => pageMeta(pages.contacto)

export default function Contact() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <AgeSection />
        <EmergencyBand />
        <LocationSection
          title="Cómo llegar"
          fields={[
            'consultorio',
            'colonia',
            'referencia',
            'horario',
            'telefono',
            'instagram',
            'estacionamiento',
          ]}
        />
      </main>
      <SimpleFooter />
    </>
  )
}
