import { Link } from "react-router-dom";
import { useLangue } from "../i18n/LangueContext";

export default function Collection() {
  const { t, contenu, fleches } = useLangue();
  const { collectionInsolite } = contenu;

  return (
    <main className="page" tabIndex={-1}>
      <Link to="/">{fleches.retour} {t("retourAccueil")}</Link>
      <h1>🎩 {collectionInsolite.titre}</h1>
      <p>{t("collectionIntro")}</p>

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