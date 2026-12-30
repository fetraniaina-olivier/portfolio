import { useEffect, useState } from 'react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'

export default function Navbar() {
  const [sombre, setSombre] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = sombre ? 'sombre' : 'clair'
  }, [sombre])

  return (
    <header className="navbar">
      <div className="conteneur nav-contenu">
        <a href="#accueil" className="logo">olivier<span>.</span></a>
        <nav>
          <a href="#projets">Projets</a>
          <a href="#competences">Compétences</a>
          <a href="#parcours">Parcours</a>
          <a href="#apropos">À propos</a>
        </nav>
        <div className="nav-droite">
          <button className="rond" onClick={() => setSombre(!sombre)} aria-label="Changer de thème">
            {sombre ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a href="#contact" className="lien">Discutons <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </header>
  )
}