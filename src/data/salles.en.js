export const salles = [
  {
    id: "climat",
    nom: "Climate and Energy Room",
    emoji: "🌍",
    intro: "How Humanity learned to live in harmony with the planet.",
    objets: [
      {
        titre: "The Battery City",
        annee: 2031,
        description:
          "Entire neighborhoods store the day's solar energy and share it at night. A city now produces more energy than it consumes.",
      },
      {
        titre: "Living Concrete",
        annee: 2036,
        description:
          "A material that captures CO₂ from the air and repairs itself. Buildings become carbon sinks.",
      },
      {
        titre: "The Clean Ocean",
        annee: 2043,
        description:
          "Jellyfish robots collect plastic from the seas. By 2043, beaches around the world are white again.",
      },
    ],
  },
  {
    id: "sante",
    nom: "Health Room",
    emoji: "🏥",
    intro: "Discoveries that changed the lives of millions of people.",
    objets: [
      {
        titre: "The Prevention Bracelet",
        annee: 2029,
        description:
          "A discreet sensor that detects signs of illness weeks before symptoms appear, and alerts the doctor.",
      },
      {
        titre: "The Universal Vaccine",
        annee: 2038,
        description:
          "A single injection protects against a whole family of viruses. Great epidemics belong to the past.",
      },
      {
        titre: "The Pocket Doctor",
        annee: 2041,
        description:
          "A free assistant, in every language, that provides first aid and advice even in villages without a hospital.",
      },
    ],
  },
  {
    id: "ia",
    nom: "AI and Education Room",
    emoji: "🤖",
    intro: "When knowledge became accessible to everyone.",
    objets: [
      {
        titre: "The Tutor for All",
        annee: 2030,
        description:
          "A free personal teacher that adapts to each student's pace, even without a fast connection.",
      },
      {
        titre: "The Universal Translator",
        annee: 2034,
        description:
          "Everyone speaks their own language and understands all the others, live. Language barriers disappear.",
      },
      {
        titre: "The School Without Walls",
        annee: 2040,
        description:
          "Global classrooms where students from every country learn together on shared projects.",
      },
    ],
  },
  {
    id: "societe",
    nom: "Society and Solidarity Room",
    emoji: "🤝",
    intro: "The human adventures that deserve to be remembered.",
    objets: [
      {
        titre: "The Global Mutual Aid Network",
        annee: 2032,
        description:
          "A platform where everyone offers an hour of their time. Millions of hours are exchanged every day.",
      },
      {
        titre: "The Planetary Shared Garden",
        annee: 2037,
        description:
          "Rooftops, courtyards and empty lots become collective vegetable gardens. Nobody goes hungry in cities anymore.",
      },
      {
        titre: "The Happy Accident",
        annee: 2044,
        description:
          "A calculation error in a laboratory gave birth to a material that purifies water. Sometimes, a bug changes the world.",
      },
    ],
  },
];

export const collectionInsolite = {
  titre: "The Unusual Collection",
  objets: [
    { titre: "The Energy Umbrella", annee: 2033, description: "An umbrella that charges your phone with rain." },
    { titre: "The Smart Sock", annee: 2039, description: "It finds its pair all by itself. A true miracle." },
  ],
};

export const expositions = {
  matin: {
    titre: "Morning exhibition: Solar Dawns",
    description:
      "Every morning, rooftops around the world catch the first light. This temporary exhibition tells how the morning sun powers millions of homes in 2046.",
  },
  apresmidi: {
    titre: "Afternoon exhibition: Schools Without Walls",
    description:
      "Students from every country learn together on shared projects. Only visible during the afternoon.",
  },
  nuit: {
    titre: "Night exhibition: Fading Memories",
    description:
      "At night, the museum reveals its most fragile memories. Hurry: they will vanish at sunrise.",
  },
};

export const quiz = [
  {
    question: "Which object captures CO₂ from the air and repairs itself?",
    options: ["Living Concrete", "The Battery City", "The Clean Ocean"],
    reponse: 0,
  },
  {
    question: "What does the Universal Translator allow?",
    options: [
      "Charging your phone",
      "Understanding every language live",
      "Finding your socks",
    ],
    reponse: 1,
  },
  {
    question: "How was the material that purifies water born?",
    options: [
      "Thanks to an inventors' contest",
      "During a space mission",
      "Thanks to a calculation error in a laboratory",
    ],
    reponse: 2,
  },
  {
    question: "What does the Prevention Bracelet do?",
    options: [
      "It translates languages",
      "It detects an illness before symptoms appear",
      "It cleans the oceans",
    ],
    reponse: 1,
  },
];