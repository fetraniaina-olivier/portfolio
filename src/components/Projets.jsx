import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { github, projets } from '../data/contenu'
import Entete from './Entete'

export default function Projets() {
  return (
    <section id="projets">
      <div className="conteneur">
        <Entete numero="01 / Projets sélectionnés" titre="Des idées qui prennent vie" texte="De l’analyse de données aux applications web, une sélection de mes réalisations." />
        <div className="grille">
          {projets.map(({ Icone, ...p }, i) => (
            <article key={p.titre} className="projet">
              <div className={`visuel ${p.couleur}`}>
                <span className="categorie">{p.categorie}</span>
                <span className="numero">0{i + 1}</span>
                <div className="cercle"><Icone size={64} strokeWidth={1.5} /></div>
                <span className="client">{p.client}</span>
                <a className="rond fleche" href={github} target="_blank" rel="noreferrer" aria-label="Voir sur GitHub">
                  <ArrowUpRight size={20} />
                </a>
              </div>
              <div className="corps">
                <p className="meta"><span>{p.type}</span><span>{p.annee}</span></p>
                <h3>{p.titre}</h3>
                <p className="doux">{p.texte}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </article>
          ))}
          <article className="appel">
            <ArrowUpRight size={36} className="vert" />
            <p className="meta">ET SI LE PROCHAIN PROJET<br />ÉTAIT LE VÔTRE ?</p>
            <h3>Créons quelque chose d’utile, ensemble.</h3>
            <a href="#contact" className="lien vert">Parlons de votre idée <ArrowRight size={18} /></a>
          </article>
        </div>
      </div>
    </section>
  )
}