import { useState } from "react";
import { Link } from "react-router-dom";
import { salles, quiz } from "../data/salles";

export default function Fin({ visitees }) {
  const [reponses, setReponses] = useState({});
  const complet = visitees.length === salles.length;
  const nbRepondues = Object.keys(reponses).length;
  const score = quiz.filter((q, i) => reponses[i] === q.reponse).length;

  const choisir = (i, choix) =>
    setReponses((prev) => (prev[i] === undefined ? { ...prev, [i]: choix } : prev));

  return (
    <main className="page">
      <h1>Fin de la visite</h1>
      <p>
        Souvenirs sauvés : {visitees.length} / {salles.length}
      </p>
      {complet ? (
        <p>Bravo, tu as sauvé tous les souvenirs ! Teste maintenant ta mémoire.</p>
      ) : (
        <p>Il reste des salles à visiter, mais tu peux déjà tenter le quiz.</p>
      )}

      <h2>🧠 Quiz final</h2>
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
          ? `Score final : ${score} / ${quiz.length} ${
              score === quiz.length ? "🎉 Tu es un vrai gardien du futur !" : "Continue, tu peux faire mieux !"
            }`
          : `Questions répondues : ${nbRepondues} / ${quiz.length}`}
      </p>

      <p>Maintenant, construisons cet avenir ensemble.</p>
      <Link to="/">Retourner au musée</Link>
    </main>
  );
}
