import { useLangue } from "../i18n/LangueContext";

export default function BarreSouvenirs({ visitees }) {
  const { t, contenu } = useLangue();
  const total = contenu.salles.length;
  const pourcentage = (visitees.length / total) * 100;

  return (
    <div className="barre">
      <p>
        {t("souvenirs")} : {visitees.length} / {total}
      </p>
      <div
        className="barre-fond"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={visitees.length}
        aria-label={t("souvenirs")}
      >
        <div className="barre-remplie" style={{ width: `${pourcentage}%` }} />
      </div>
    </div>
  );
}