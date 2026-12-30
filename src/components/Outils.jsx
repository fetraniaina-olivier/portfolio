import { useState } from 'react'
import { outils } from '../data/contenu'
import Entete from './Entete'

export default function Outils() {
  const [actif, setActif] = useState(null)

  return (
    <section id="competences" className="clair">
      <div className="conteneur">
        <Entete numero="02 / Ma boîte à outils" titre="La technique au service de l’idée" texte="Un socle en mathématiques. Une approche tournée vers la pratique." />
        <div className="grille">
          {outils.map(({ Icone, titre, liste }) => (
            <div key={titre} className="outil">
              <Icone size={34} className="vert" />
              <h3>{titre}</h3>
              <ul className="tags">
                {liste.map((x) => (
                  <li key={x}>
                    <button
                      className={actif === x ? 'puce active' : 'puce'}
                      onClick={() => setActif(actif === x ? null : x)}
                    >
                      {x}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}