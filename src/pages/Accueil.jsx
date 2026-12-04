import { Link } from "react-router-dom";
import { salles } from "../data/salles";
import BarreSouvenirs from "../components/BarreSouvenirs";
import Guide from "../components/Guide";

export default function Accueil({ visitees }) {
  return (
    <main className="page">
      <h1>Musée 2046</h1>
      <p>
        Tu reviens du futur, mais tes souvenirs s'effacent. Visite les salles
        pour les sauver !
      </p>

      <Guide message="Bienvenue ! Je t'accompagne dans ce musée du futur. Choisis une salle pour commencer." />
      <BarreSouvenirs visitees={visitees} />

      <ul className="liste-salles">
        {salles.map((s) => (
          <li key={s.id}>
            <Link to={`/salle/${s.id}`}>
              {s.emoji} {s.nom} {visitees.includes(s.id) && "✅"}
            </Link>
          </li>
        ))}
      </ul>

     <nav className="liens-bonus">
  <Link to="/collection">🎩 Collection insolite</Link>
  <Link to="/exposition">⏳ Exposition éphémère</Link>
  <Link to="/fin">🏁 Terminer la visite</Link>
</nav>
    </main>
  );
}