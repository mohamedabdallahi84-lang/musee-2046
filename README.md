# 🏛️ Musée 2046 – Les souvenirs du futur

Projet de la **Nuit de l'Info 2026** (20ᵉ édition) – Sujet 1 : *le musée des réussites de l'Humanité*.

🔗 **Site en ligne** : https://musee-2046-bice.vercel.app

## 💡 Le concept

Tu reviens de 2046, mais tes souvenirs s'effacent. Visite les salles du musée pour les sauver avant qu'ils disparaissent. Un guide, **Nova**, t'accompagne, et une barre de progression montre combien de souvenirs tu as sauvés.

## ✨ Fonctionnalités

- 🏛️ **4 salles thématiques** : Climat et Énergie, Santé, IA et Éducation, Société et Solidarité
- 🎩 **Collection insolite** : des objets nés de hasards heureux
- ⏳ **Exposition éphémère** : elle change selon l'heure de la visite (matin, après-midi, nuit)
- 🤖 **Visite guidée** avec Nova, notre mascotte
- 🧠 **Quiz final** pour retenir ce qu'on a vu
- 🌍 **Trois langues** : français, anglais et arabe (avec affichage de droite à gauche)
- ♿ **Accessible à tous** : navigation au clavier, bouton « Aller au contenu », contrastes forts, lecteur d'écran (`aria-live`, barre de progression accessible), animations réduites si demandé

## 🛠️ Technologies

- React + Vite
- React Router (`HashRouter`)
- Site statique, sans backend : rapide, léger, hébergé sur Vercel (CDN mondial)

## 🚀 Lancer le projet en local

```bash
git clone https://github.com/mohamedabdallahi84-lang/musee-2046.git
cd musee-2046
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## 📁 Structure

```
src/
  components/   Entete, Guide, BarreSouvenirs
  data/         contenus du musée en fr / en / ar
  i18n/         textes de l'interface et gestion de la langue
  pages/        Accueil, Salle, Collection, Exposition, Fin
```

## 👥 Équipe 

Projet réalisé pendant la Nuit de l'Info 2026 par  éauipe prototype.