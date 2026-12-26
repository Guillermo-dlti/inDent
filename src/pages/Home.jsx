import DoctorIntro from '../components/home/DoctorIntro'
import HomeHero from '../components/home/HomeHero'
import OfficeIntro from '../components/home/OfficeIntro'
import ServicesSummary from '../components/home/ServicesSummary'

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <HomeHero />
      <ServicesSummary />
      <DoctorIntro />
      <OfficeIntro />
    </main>
  )
}
