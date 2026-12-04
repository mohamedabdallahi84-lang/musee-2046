import { Link } from "react-router-dom";
import BarreSouvenirs from "../components/BarreSouvenirs";
import Guide from "../components/Guide";
import { useLangue } from "../i18n/LangueContext";

export default function Accueil({ visitees }) {
  const { t, contenu } = useLangue();

  return (
    <main className="page" tabIndex={-1}>
      <h1>{t("titre")}</h1>
      <p>{t("accueilIntro")}</p>

      <Guide message={t("guideAccueil")} />
      <BarreSouvenirs visitees={visitees} />

      <ul className="liste-salles">
        {contenu.salles.map((s) => (
          <li key={s.id}>
            <Link to={`/salle/${s.id}`}>
              {s.emoji} {s.nom}{" "}
              {visitees.includes(s.id) && (
                <span role="img" aria-label={t("visitee")}>✅</span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <nav className="liens-bonus">
        <Link to="/collection">{t("collectionLien")}</Link>
        <Link to="/exposition">{t("expositionLien")}</Link>
        <Link to="/fin">{t("finLien")}</Link>
      </nav>
    </main>
  );
}