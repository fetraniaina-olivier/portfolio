import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projets from './components/Projets'
import Outils from './components/Outils'
import Parcours from './components/Parcours'
import APropos from './components/APropos'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projets />
        <Outils />
        <Parcours />
        <APropos />
        <Contact />
      </main>
      <Footer />
    </>
  )
}