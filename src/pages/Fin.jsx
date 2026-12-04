import { Link } from "react-router-dom";
import { salles } from "../data/salles";

export default function Fin({ visitees }) {
  const complet = visitees.length === salles.length;

  return (
    <main className="page">
      <h1>Fin de la visite</h1>
      <p>
        Souvenirs sauvés : {visitees.length} / {salles.length}
      </p>
      {complet ? (
        <p>
          Bravo, tu as sauvé tous les souvenirs ! Maintenant, construisons cet
          avenir ensemble.
        </p>
      ) : (
        <p>Il reste des salles à visiter pour sauver tous tes souvenirs.</p>
      )}
      <Link to="/">Retourner au musée</Link>
    </main>
  );
}
