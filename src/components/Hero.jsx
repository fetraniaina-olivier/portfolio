import { ArrowDown, ArrowUpRight, BrainCircuit, Download, MapPin, Sparkles } from 'lucide-react'
import { github } from '../data/contenu'
import photo from '../assets/photo.png'

const domaines = ['Data Science', 'Machine Learning', 'Développement web', 'Automatisation']

export default function Hero() {
  return (
    <>
      <section id="accueil" className="conteneur">
        <div className="hero">
          <div>
            <p className="statut"><i></i> À la recherche de nouvelles opportunités</p>
            <p className="bonjour">Bonjour, je suis RAZAFIMANDIMBY Fetraniaina Olivier <span>↗</span></p>
            <h1>Des données.<br />Des idées.<br /><span>De l’impact.</span></h1>
            <p className="intro">Data Scientist & Développeur IA, je transforme les données en solutions intelligentes et les idées en applications concrètes.</p>
            <div className="actions">
              <a href="#projets" className="bouton plein">Découvrir mes projets <ArrowDown size={18} /></a>
              <a href="/cv.pdf" download="CV_RAZAFIMANDIMBY Fetraniaina_Olivier.pdf" className="bouton">Mon CV <Download size={18} /></a>
            </div>
            <div className="infos">
              <span><MapPin size={16} /> Fianarantsoa, Madagascar</span>
              <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
            </div>
          </div>

          <div className="portrait">
            <div className="carte-photo">
              <img src={photo} alt="Fetraniaina Olivier" />
              <span className="plus">+</span>
              <div className="legende">
                <small>RAZAFIMANDIMBY</small>
                <strong>Fetraniaina Olivier</strong>
                <span>Data Scientist & Développeur IA</span>
              </div>
            </div>
            <div className="badge">
              <BrainCircuit size={26} />
              <div>
                <strong>Data × Intelligence artificielle</strong>
                <small>Construire des solutions utiles.</small>
              </div>
            </div>
            <p className="lieu">FIANARANTSOA · MADAGASCAR</p>
          </div>
        </div>

        <div className="devise">
          <span>La curiosité comme moteur. La donnée comme levier.</span>
          <a href="#projets" className="lien">Explorer le portfolio <ArrowDown size={18} /></a>
        </div>
      </section>

      <div className="bande">
        <div className="conteneur">
          {domaines.map((d) => <span key={d}><Sparkles size={18} /> {d}</span>)}
        </div>
      </div>
    </>
  )
}