import Hero from '../components/Hero'
import EditorialMarquee from '../components/EditorialMarquee'
import Catalog from '../components/Catalog'
import Manifesto from '../components/Manifesto'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <EditorialMarquee />
      <Catalog />
      <Manifesto />
      <Contact />
    </main>
  )
}
