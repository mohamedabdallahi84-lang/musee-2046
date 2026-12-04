export const salles = [
  {
    id: "climat",
    nom: "Salle Climat et Énergie",
    emoji: "🌍",
    intro: "Comment l'Humanité a appris à vivre en harmonie avec la planète.",
    objets: [
      {
        titre: "La Ville-Batterie",
        annee: 2031,
        description:
          "Des quartiers entiers stockent l'énergie solaire de la journée et la partagent la nuit. Une ville produit désormais plus d'énergie qu'elle n'en consomme.",
      },
      {
        titre: "Le Béton Vivant",
        annee: 2036,
        description:
          "Un matériau qui capte le CO₂ de l'air et se répare tout seul. Les immeubles deviennent des puits de carbone.",
      },
      {
        titre: "L'Océan Propre",
        annee: 2043,
        description:
          "Des robots-méduses collectent le plastique des mers. En 2043, les plages du monde entier sont redevenues blanches.",
      },
    ],
  },
  {
    id: "sante",
    nom: "Salle Santé",
    emoji: "🏥",
    intro: "Les découvertes qui ont changé la vie de millions de personnes.",
    objets: [
      {
        titre: "Le Bracelet Prévention",
        annee: 2029,
        description:
          "Un capteur discret qui détecte les signes d'une maladie des semaines avant les symptômes, et prévient le médecin.",
      },
      {
        titre: "Le Vaccin Universel",
        annee: 2038,
        description:
          "Une seule injection protège contre toute une famille de virus. Les grandes épidémies appartiennent au passé.",
      },
      {
        titre: "Le Médecin de Poche",
        annee: 2041,
        description:
          "Un assistant gratuit, dans toutes les langues, qui apporte les premiers soins et des conseils même dans les villages sans hôpital.",
      },
    ],
  },
  {
    id: "ia",
    nom: "Salle IA et Éducation",
    emoji: "🤖",
    intro: "Quand la connaissance est devenue accessible à tous.",
    objets: [
      {
        titre: "Le Tuteur pour Tous",
        annee: 2030,
        description:
          "Un professeur personnel, gratuit, qui s'adapte au rythme de chaque élève, même sans connexion rapide.",
      },
      {
        titre: "Le Traducteur Universel",
        annee: 2034,
        description:
          "Chacun parle sa langue et comprend toutes les autres, en direct. Les frontières linguistiques disparaissent.",
      },
      {
        titre: "L'École Sans Murs",
        annee: 2040,
        description:
          "Des classes mondiales où des élèves de tous les pays apprennent ensemble sur des projets communs.",
      },
    ],
  },
  {
    id: "societe",
    nom: "Salle Société et Solidarité",
    emoji: "🤝",
    intro: "Les aventures humaines qui méritent de rester dans les mémoires.",
    objets: [
      {
        titre: "Le Réseau d'Entraide Mondial",
        annee: 2032,
        description:
          "Une plateforme où chacun offre une heure de son temps. Des millions d'heures échangées chaque jour.",
      },
      {
        titre: "Le Jardin Partagé Planétaire",
        annee: 2037,
        description:
          "Des toits, des cours et des terrains vides deviennent des potagers collectifs. Plus personne n'a faim dans les villes.",
      },
      {
        titre: "Le Hasard Heureux",
        annee: 2044,
        description:
          "Une erreur de calcul dans un laboratoire a donné naissance à un matériau qui purifie l'eau. Parfois, un bug change le monde.",
      },
    ],
  },
];

export const collectionInsolite = {
  titre: "La Collection Insolite",
  objets: [
    { titre: "Le Parapluie à Énergie", annee: 2033, description: "Un parapluie qui recharge ton téléphone avec la pluie." },
    { titre: "La Chaussette Intelligente", annee: 2039, description: "Elle retrouve sa paire toute seule. Un vrai miracle." },
  ],
};
export const expositions = {
  matin: {
    titre: "Exposition du matin : Les Aurores Solaires",
    description:
      "Chaque matin, les toits du monde captent la première lumière. Cette exposition éphémère raconte comment le soleil du matin alimente des millions de foyers en 2046.",
  },
  apresmidi: {
    titre: "Exposition de l'après-midi : Les Écoles Sans Murs",
    description:
      "Des élèves de tous les pays apprennent ensemble sur des projets communs. Visible seulement pendant l'après-midi.",
  },
  nuit: {
    titre: "Exposition de nuit : Les Souvenirs Qui S'effacent",
    description:
      "La nuit, le musée dévoile ses souvenirs les plus fragiles. Dépêche-toi : ils disparaîtront au lever du jour.",
  },
};

export const quiz = [
  {
    question: "Quel objet capte le CO₂ de l'air et se répare tout seul ?",
    options: ["Le Béton Vivant", "La Ville-Batterie", "L'Océan Propre"],
    reponse: 0,
  },
  {
    question: "Que permet le Traducteur Universel ?",
    options: [
      "Recharger son téléphone",
      "Comprendre toutes les langues en direct",
      "Retrouver ses chaussettes",
    ],
    reponse: 1,
  },
  {
    question: "Comment est né le matériau qui purifie l'eau ?",
    options: [
      "Grâce à un concours Lépine",
      "Pendant une mission spatiale",
      "Grâce à une erreur de calcul dans un laboratoire",
    ],
    reponse: 2,
  },
  {
    question: "Que fait le Bracelet Prévention ?",
    options: [
      "Il traduit les langues",
      "Il détecte une maladie avant les symptômes",
      "Il nettoie les océans",
    ],
    reponse: 1,
  },
];