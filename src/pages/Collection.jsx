import { Link } from "react-router-dom";
import { collectionInsolite } from "../data/salles";

export default function Collection() {
  return (
    <main className="page">
      <Link to="/">← Accueil</Link>
      <h1>🎩 {collectionInsolite.titre}</h1>
      <p>Des objets étranges, nés de hasards heureux ou d'idées un peu folles.</p>

      <ul className="objets">
        {collectionInsolite.objets.map((o) => (
          <li key={o.titre}>
            <h2>
              {o.titre} <span>({o.annee})</span>
            </h2>
            <p>{o.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}