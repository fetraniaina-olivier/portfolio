import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { email } from '../data/contenu'

export default function Contact() {
  return (
    <section id="contact" className="clair bordure">
      <div className="conteneur contact">
        <div>
          <p className="surtitre">05 / Et maintenant ?</p>
          <h2 className="geant">Une idée, un projet,<br />une opportunité <span>?</span></h2>
          <p className="intro large">Je suis à la recherche d’un poste de Data Scientist ou de Développeur IA. Faisons connaissance et parlons de ce que nous pourrions construire.</p>
          <div className="coordonnees">
            <a href={`mailto:${email}`}><Mail size={20} className="vert" /> {email} <ArrowUpRight size={16} className="vert" /></a>
            <a href="tel:+261388471100"><Phone size={20} className="vert" /> +261 38 84 711 00 / +261 33 00 956 06</a>
          </div>
        </div>
        <a href={`mailto:${email}`} className="grand-rond" aria-label="M’écrire"><ArrowUpRight size={40} /></a>
      </div>
    </section>
  )
}