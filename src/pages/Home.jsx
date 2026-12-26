import HomeHero from '../components/home/HomeHero'
import ServicesSummary from '../components/home/ServicesSummary'

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <HomeHero />
      <ServicesSummary />
    </main>
  )
}
