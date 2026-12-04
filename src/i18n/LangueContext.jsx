import { createContext, useContext, useEffect, useState } from "react";
import { textes } from "./textes";
import { getContenu } from "../data/contenu";

const LangueContext = createContext();

export function LangueProvider({ children }) {
  const [langue, setLangue] = useState(() => {
    try {
      return localStorage.getItem("langue") || "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = langue;
    document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("langue", langue);
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [langue]);

  const t = (cle) => textes[langue]?.[cle] ?? textes.fr[cle];
  const contenu = getContenu(langue);
  const fleches =
    langue === "ar" ? { retour: "→", suite: "←" } : { retour: "←", suite: "→" };

  return (
    <LangueContext.Provider value={{ langue, setLangue, t, contenu, fleches }}>
      {children}
    </LangueContext.Provider>
  );
}

export const useLangue = () => useContext(LangueContext);