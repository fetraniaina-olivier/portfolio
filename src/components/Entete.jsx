export default function Entete({ numero, titre, texte }) {
  return (
    <div className="entete">
      <div>
        <p className="surtitre">{numero}</p>
        <h2>{titre}<span>.</span></h2>
      </div>
      {texte && <p className="entete-texte">{texte}</p>}
    </div>
  )
}