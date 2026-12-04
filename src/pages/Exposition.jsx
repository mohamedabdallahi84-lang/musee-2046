import { Link } from "react-router-dom";
import { useLangue } from "../i18n/LangueContext";

export default function Exposition() {
  const { t, contenu, fleches } = useLangue();
  const heure = new Date().getHours();
  const cle =
    heure >= 6 && heure < 12 ? "matin" : heure >= 12 && heure < 20 ? "apresmidi" : "nuit";
  const expo = contenu.expositions[cle];

  return (
    <main className="page" tabIndex={-1}>
      <Link to="/">{fleches.retour} {t("retourAccueil")}</Link>
      <h1>⏳ {t("expoTitre")}</h1>
      <p>{t("expoIntro")}</p>

      <div className="exposition">
        <h2>{expo.titre}</h2>
        <p>{expo.description}</p>
      </div>
    </main>
  );
}