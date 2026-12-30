import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import { experiences } from '../data/contenu'
import Entete from './Entete'

export default function Parcours() {
  return (
    <section id="parcours">
      <div className="conteneur">
        <div className="ligne-titre">
          <Entete numero="03 / Mon parcours" titre="Apprendre. Construire. Évoluer" />
          <BriefcaseBusiness size={34} />
        </div>
        {experiences.map(([date, poste, lieu, badge, texte]) => (
          <div key={poste + lieu} className="experience">
            <span className="doux">{date}</span>
            <div>
              <h3>{poste}</h3>
              <p>{lieu} <em>{badge}</em></p>
              <p className="doux">{texte}</p>
            </div>
            <ArrowUpRight size={20} />
          </div>
        ))}
      </div>
    </section>
  )
}