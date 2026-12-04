import { Link } from "react-router-dom";
import { expositions } from "../data/salles";

export default function Exposition() {
  const heure = new Date().getHours();
  const cle =
    heure >= 6 && heure < 12 ? "matin" : heure >= 12 && heure < 20 ? "apresmidi" : "nuit";
  const expo = expositions[cle];

  return (
    <main className="page">
      <Link to="/">← Accueil</Link>
      <h1>⏳ Exposition éphémère</h1>
      <p>Cette exposition change selon l'heure. Reviens à un autre moment pour en découvrir une autre !</p>

      <div className="objets">
        <div className="exposition">
          <h2>{expo.titre}</h2>
          <p>{expo.description}</p>
        </div>
      </div>
    </main>
  );
}