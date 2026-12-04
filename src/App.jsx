import { useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Salle from "./pages/Salle";
import Fin from "./pages/Fin";
import "./App.css";
import Collection from "./pages/Collection";
import Exposition from "./pages/Exposition";
export default function App() {
  const [visitees, setVisitees] = useState([]);

  const marquerVisitee = (id) =>
    setVisitees((prev) => (prev.includes(id) ? prev : [...prev, id]));

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Accueil visitees={visitees} />} />
<Route path="/salle/:id" element={<Salle onVisite={marquerVisitee} visitees={visitees} />} />
        <Route path="/fin" element={<Fin visitees={visitees} />} />
        <Route path="/collection" element={<Collection />} />
<Route path="/exposition" element={<Exposition />} />
      </Routes>
    </HashRouter>
  );
}