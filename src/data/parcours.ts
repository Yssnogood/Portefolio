export interface TimelineEntry {
  /** Période affichée en police mono, ex. « 2024 – 2026 ». */
  period: string;
  title: string;
  /** Structure et lieu. */
  place: string;
  /** Points détaillés (facultatifs). */
  items?: string[];
  /** Pastille rouge (étape en cours ou mise en avant) au lieu de grise. */
  highlight?: boolean;
}

export const experience: TimelineEntry[] = [
  {
    period: '2026 – aujourd’hui · alternance',
    title: 'Développeur en alternance',
    place: 'NIU Ingénierie Construction · Colombelles (Caen)',
    highlight: true,
  },
  {
    period: 'Janv. – mars 2026',
    title: 'Stagiaire développeur ERP',
    place: 'McDonald’s · Rouen',
    items: [
      'Analyse des besoins internes et conception de l’ERP',
      'Développement de fonctionnalités et mise en place de la sécurité',
    ],
  },
  {
    period: 'Avril – juin 2022',
    title: 'Stagiaire développeur',
    place: 'Orange Innovation · Caen',
    items: [
      'Étude de faisabilité pour numériser les archives du site',
      'Conception d’une application de recherche de documents dans une base de données',
      'Formation des utilisateurs à l’outil',
    ],
  },
];

export const formation: TimelineEntry[] = [
  {
    period: '2024 – 2026',
    title: 'Développeur concepteur',
    place: 'Zone01 · Campus Saint Marc, Rouen',
    items: ['Apprentissage par projets, en équipe et en autonomie', 'Go, JavaScript, web temps réel, GraphQL'],
    highlight: true,
  },
  {
    period: '2022 – 2024',
    title: 'Études de master informatique, parcours IA',
    place: 'Université Caen Normandie',
    items: ['Bases solides en intelligence artificielle'],
  },
  {
    period: '2019 – 2022',
    title: 'Licence informatique',
    place: 'Université Caen Normandie',
    items: ['Création de projets dans de nombreux langages', 'SAAK, jeu de puzzle façon RPG en Python'],
  },
];
