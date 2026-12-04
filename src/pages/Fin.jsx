import { useState } from "react";
import { Link } from "react-router-dom";
import { useLangue } from "../i18n/LangueContext";

export default function Fin({ visitees }) {
  const { t, contenu } = useLangue();
  const { salles, quiz } = contenu;
  const [reponses, setReponses] = useState({});

  const complet = visitees.length === salles.length;
  const nbRepondues = Object.keys(reponses).length;
  const score = quiz.filter((q, i) => reponses[i] === q.reponse).length;

  const choisir = (i, choix) =>
    setReponses((prev) => (prev[i] === undefined ? { ...prev, [i]: choix } : prev));

  return (
    <main className="page" tabIndex={-1}>
      <h1>{t("finTitre")}</h1>
      <p>
        {t("souvenirs")} : {visitees.length} / {salles.length}
      </p>
      <p>{complet ? t("finBravo") : t("finReste")}</p>

      <h2>{t("quizTitre")}</h2>
      {quiz.map((q, i) => (
        <div className="quiz" key={q.question}>
          <p>
            <strong>
              {i + 1}. {q.question}
            </strong>
          </p>
          {q.options.map((opt, j) => {
            const repondu = reponses[i] !== undefined;
            let classe = "option";
            if (repondu && j === q.reponse) classe += " juste";
            else if (repondu && j === reponses[i]) classe += " faux";
            return (
              <button
                key={opt}
                className={classe}
                onClick={() => choisir(i, j)}
                disabled={repondu}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ))}

      <p aria-live="polite">
        {nbRepondues === quiz.length
          ? `${t("scoreFinal")} : ${score} / ${quiz.length} ${
              score === quiz.length ? t("bravoGardien") : t("continuer")
            }`
          : `${t("repondues")} : ${nbRepondues} / ${quiz.length}`}
      </p>

      <p>{t("construisons")}</p>
      <Link to="/">{t("retourMusee")}</Link>
    </main>
  );
}
