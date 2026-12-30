import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { github } from '../data/contenu'

export default function Footer() {
  return (
    <footer>
      <div className="conteneur pied">
        <a href="#accueil" className="logo">olivier<span>.</span></a>
        <div className="nav-droite">
          <small className="doux">© 2026 Fetraniaina Olivier · Fait avec passion à Madagascar.</small>
          <a href={github} target="_blank" rel="noreferrer" className="lien">GitHub <ArrowUpRight size={16} /></a>
          <a href="#accueil" className="rond" aria-label="Retour en haut"><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}