import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import BarreSouvenirs from "../components/BarreSouvenirs";
import Guide from "../components/Guide";
import { useLangue } from "../i18n/LangueContext";

export default function Salle({ onVisite, visitees }) {
  const { id } = useParams();
  const { t, contenu, fleches } = useLangue();
  const { salles } = contenu;
  const index = salles.findIndex((s) => s.id === id);
  const salle = salles[index];

  useEffect(() => {
    if (salle) onVisite(id);
  }, [id]);

  if (!salle) {
    return (
      <main className="page" tabIndex={-1}>
        <p>{t("salleInconnue")}</p>
        <Link to="/">{fleches.retour} {t("retourAccueil")}</Link>
      </main>
    );
  }

  const precedente = salles[index - 1];
  const suivante = salles[index + 1];

  return (
    <main className="page" tabIndex={-1}>
      <Link to="/">{fleches.retour} {t("retourAccueil")}</Link>
      <h1>
        {salle.emoji} {salle.nom}
      </h1>
      <p>{salle.intro}</p>

      <Guide message={t("guideSalle")} />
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
        {precedente ? (
          <Link to={`/salle/${precedente.id}`}>
            {fleches.retour} {precedente.nom}
          </Link>
        ) : (
          <span />
        )}
        {suivante ? (
          <Link to={`/salle/${suivante.id}`}>
            {suivante.nom} {fleches.suite}
          </Link>
        ) : (
          <Link to="/fin">
            {t("terminer")} {fleches.suite}
          </Link>
        )}
      </nav>
    </main>
  );
}