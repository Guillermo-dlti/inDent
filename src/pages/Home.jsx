import DoctorIntro from '../components/home/DoctorIntro'
import HomeHero from '../components/home/HomeHero'
import OfficeIntro from '../components/home/OfficeIntro'
import ServicesSummary from '../components/home/ServicesSummary'
import Closing from '../components/layout/Closing'
import { pages } from '../data/pages'
import { pageMeta } from '../data/seo'
import { listoParaBuscadores } from '../data/site'
import { dentistData } from '../data/structuredData'

export const meta = () => [
  ...pageMeta(pages.inicio),
  ...(listoParaBuscadores ? [{ 'script:ld+json': dentistData() }] : []),
]

export default function Home() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <HomeHero />
        <ServicesSummary />
        <DoctorIntro />
        <OfficeIntro />
      </main>
      <Closing
        title="Agenda su cita"
        piece="magenta"
        pieceClassName="top-[-24%] right-[-8%] w-[46%] -rotate-16"
      />
    </>
  )
}
