import { useLangue } from "../i18n/LangueContext";

const langues = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

export default function Entete() {
  const { langue, setLangue, t } = useLangue();

  return (
    <header className="entete">
      <button
        className="skip"
        onClick={() => document.querySelector("main")?.focus()}
      >
        {t("aller")}
      </button>

      <div className="langues" role="group" aria-label={t("langue")}>
        {langues.map((l) => (
          <button
            key={l.code}
            lang={l.code}
            aria-pressed={langue === l.code}
            className={langue === l.code ? "actif" : ""}
            onClick={() => setLangue(l.code)}
          >
            {l.label}
          </button>
        ))}
      </div>
    </header>
  );
}