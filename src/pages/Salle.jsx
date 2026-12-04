import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { salles } from "../data/salles";
import BarreSouvenirs from "../components/BarreSouvenirs";
import Guide from "../components/Guide";

export default function Salle({ onVisite, visitees }) {
  const { id } = useParams();
  const index = salles.findIndex((s) => s.id === id);
  const salle = salles[index];

  useEffect(() => {
    if (salle) onVisite(id);
  }, [id]);

  if (!salle) {
    return (
      <main className="page">
        <p>Cette salle n'existe pas.</p>
        <Link to="/">Retour à l'accueil</Link>
      </main>
    );
  }

  const precedente = salles[index - 1];
  const suivante = salles[index + 1];

  return (
    <main className="page">
      <Link to="/">← Accueil</Link>
      <h1>
        {salle.emoji} {salle.nom}
      </h1>
      <p>{salle.intro}</p>

      <Guide message="Regarde bien chaque objet : ce sont des souvenirs à sauver avant qu'ils s'effacent !" />
      <BarreSouvenirs visitees={visitees} />

      <ul className="objets">
        {salle.objets.map((o) => (
          <li key={o.titre}>
            <h2>
              {o.titre} <span>({o.annee})</span>
            </h2>
            <p>{o.description}</p>
          </li>
        ))}
      </ul>

      <nav className="navigation-salles">
        {precedente && (
          <Link to={`/salle/${precedente.id}`}>← {precedente.nom}</Link>
        )}
        {suivante ? (
          <Link to={`/salle/${suivante.id}`}>{suivante.nom} →</Link>
        ) : (
          <Link to="/fin">Terminer la visite →</Link>
        )}
      </nav>
    </main>
  );
}