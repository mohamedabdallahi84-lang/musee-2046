import { salles } from "../data/salles";

export default function BarreSouvenirs({ visitees }) {
  const total = salles.length;
  const pourcentage = (visitees.length / total) * 100;

  return (
    <div className="barre">
      <p>
        Souvenirs sauvés : {visitees.length} / {total}
      </p>
      <div
        className="barre-fond"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={visitees.length}
        aria-label="Souvenirs sauvés"
      >
        <div className="barre-remplie" style={{ width: `${pourcentage}%` }} />
      </div>
    </div>
  );
}