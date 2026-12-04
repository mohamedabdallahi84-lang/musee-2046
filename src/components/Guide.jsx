import { useLangue } from "../i18n/LangueContext";

export default function Guide({ message }) {
  const { t } = useLangue();

  return (
    <div className="guide">
      <span className="guide-emoji" aria-hidden="true">🤖</span>
      <p className="guide-bulle" aria-live="polite">
        <strong>{t("guideNom")}</strong> {message}
      </p>
    </div>
  );
}