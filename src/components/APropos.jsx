import { GraduationCap } from 'lucide-react'
import { formations } from '../data/contenu'

export default function APropos() {
  return (
    <section id="apropos" className="bordure">
      <div className="conteneur apropos">
        <div>
          <p className="surtitre">04 / Un peu plus sur moi</p>
          <h2>Curieux par nature.<br /><span>Rigoureux par formation.</span></h2>
          <p className="intro large">Diplômé d’un Master 2 en Gouvernance et Ingénierie des Données à l’ENI Fianarantsoa, je me spécialise en Data Science et en intelligence artificielle.</p>
          <p className="intro large">Mon parcours en mathématiques nourrit ma façon d’aborder les problèmes. J’aime comprendre, expérimenter et développer des solutions concrètes, de la prédiction épidémiologique à la recommandation d’emploi.</p>
          <div className="langues">
            <p>Malagasy<small>Natif</small></p>
            <p>Français<small>B2</small></p>
            <p>Anglais<small>Lecture technique</small></p>
          </div>
        </div>
        <div className="formation">
          <GraduationCap size={36} className="vert" />
          <h3>Formation</h3>
          {formations.map(([date, titre, lieu]) => (
            <div key={titre} className="diplome">
              <span className="vert">{date}</span>
              <p>{titre}</p>
              <small className="doux">{lieu}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}