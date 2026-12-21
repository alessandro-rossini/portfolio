// Dati del sito. ATTENZIONE: email, link e alcune date sono FITTIZI, da sostituire con quelli veri.

export const site = {
  name: "Alessandro Rossini",
  initials: "AR",
  role: "Studente di Informatica",
  tagline: "Creo app mobile e i servizi cloud che le fanno funzionare.",
  description:
    "Portfolio di Alessandro Rossini, studente di Informatica all’Università di Pisa: app mobile, web e architetture cloud.",
  location: "Pisa, Italia",
  // Frasi che si scrivono e cancellano da sole sotto il nome nella hero
  roles: [
    "Studente di Informatica a Pisa",
    "Sviluppo app Android e React Native",
    "Futuro solution architect",
  ],
  email: "ciao@alessandro-rossini.dev", // fittizia
  linkedin: "https://www.linkedin.com/in/alessandro-rossini", // fittizio
  github: "https://github.com/alessandro-rossini", // fittizio
};

export const sections = [
  { id: "about", label: "Chi sono" },
  { id: "skills", label: "Competenze" },
  { id: "projects", label: "Progetti" },
  { id: "experience", label: "Percorso" },
  { id: "contact", label: "Contatti" },
];

// Frase d'apertura di "Chi sono", in evidenza
export const aboutLead =
  "Studio Informatica a Pisa e mi piace progettare app e i sistemi che ci stanno dietro.";

export const about = [
  "Mi piace creare app che posso usare ogni giorno sul mio telefono, e capire come tutti i pezzi dietro (server, database, cloud) lavorano insieme.",
  "Durante la triennale ho scelto gli esami di sviluppo di app mobili e web, e il prossimo passo è la laurea magistrale in ICT Solutions Architect: voglio imparare a progettare sistemi completi, non solo a scriverne il codice.",
];

// "In questo momento": cosa stai facendo adesso. Aggiornalo ogni tanto, fa capire che il sito è vivo.
export const now = [
  {
    emoji: "📚",
    text: "Preparo gli esami di Cloud computing e Laboratorio di basi di dati",
  },
  {
    emoji: "🎓",
    text: "Mi preparo alla magistrale in ICT Solutions Architect",
  },
  {
    emoji: "💼",
    text: "Cerco un part-time come sviluppatore da affiancare allo studio",
  },
];

// Hobby: tre o quattro bastano. Skate è vero, gli altri sono FITTIZI: sostituiscili con i tuoi.
export const hobbies = [
  {
    emoji: "🛹",
    title: "Skate",
    text: "Appena posso sono sul lungarno a provare trick nuovi.",
  },
  {
    emoji: "🎧",
    title: "Musica",
    text: "Playlist diverse per studiare, programmare e andare in skate.",
  },
  {
    emoji: "✈️",
    title: "Viaggi",
    text: "Mi piace scoprire città nuove, possibilmente a piedi.",
  },
];

export const highlights = [
  { value: "6", label: "progetti realizzati" },
  { value: "4", label: "aree: mobile, web, backend, cloud" },
  { value: "2027", label: "inizio magistrale" },
];

export const skillGroups = [
  {
    title: "Mobile",
    icon: "📱",
    items: ["Kotlin", "Jetpack Compose", "React Native", "Firebase"],
  },
  {
    title: "Web",
    icon: "🌐",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Astro"],
  },
  {
    title: "Backend e database",
    icon: "🗄️",
    items: ["Node.js", "Java", "SQL", "PostgreSQL", "API REST"],
  },
  {
    title: "Cloud e DevOps",
    icon: "☁️",
    items: ["Git", "GitHub Actions", "Docker", "AWS (in studio)"],
  },
];

// details: si apre con "Mostra dettagli" sotto ogni voce. Tienilo breve: 3-6 punti per gruppo.
export const experience = [
  {
    period: "2027 – 2029",
    title: "Laurea magistrale in Informatica",
    place: "Università di Pisa · curriculum ICT Solutions Architect",
    text: "In programma. Sistemi distribuiti scalabili, modellazione dei processi di business, cloud e startup.",
    upcoming: true,
    details: [
      {
        label: "Esami a scelta previsti",
        items: [
          "Scalable Distributed Computing",
          "Business Process Modeling",
          "Laboratorio ICT Startup Building",
          "Machine Learning",
          "Advanced Databases",
        ],
      },
      {
        label: "Obiettivo",
        items: [
          "Imparare a progettare sistemi completi (app, servizi, dati e cloud) per diventare solution architect.",
        ],
      },
    ],
  },
  {
    period: "2026",
    title: "Sviluppatore mobile part-time",
    place: "Startup pisana (fittizio)",
    text: "Sviluppo di nuove schermate in React Native e integrazione con le API del backend.",
    details: [
      {
        label: "Cosa facevo",
        items: [
          "Sviluppo di 5 nuove schermate dell’app, dal design in Figma al rilascio",
          "Collegamento dell’app alle API REST del backend, con gestione di errori e assenza di rete",
          "Revisione del codice dei colleghi tramite pull request su GitHub",
        ],
      },
      {
        label: "Tecnologie",
        items: ["React Native", "TypeScript", "REST API", "GitHub Actions"],
      },
      {
        label: "Risultati",
        items: [
          "Tempo di apertura della schermata principale ridotto del 40% (dato fittizio)",
        ],
      },
    ],
  },
  {
    period: "2023 – 2026",
    title: "Laurea triennale in Informatica",
    place: "Università di Pisa",
    text: "Esami a scelta: Sviluppo di applicazioni mobili (Android) e Sviluppo di applicazioni web.",
    details: [
      {
        label: "Materie principali",
        items: [
          "Sviluppo di applicazioni mobili (Android, Kotlin)",
          "Sviluppo di applicazioni web",
          "Basi di dati e SQL",
          "Ingegneria del software",
          "Reti di calcolatori",
          "Cloud computing",
        ],
      },
      {
        label: "Tesi (fittizia)",
        items: [
          "Progettazione di un’app mobile offline-first con sincronizzazione su cloud",
        ],
      },
    ],
  },
];
