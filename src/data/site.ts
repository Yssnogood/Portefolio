interface Site {
  name: string;
  title: string;
  description: string;
  email: string;
  github: string;
  /** URL complète du profil LinkedIn. Vide = icône du hero et bouton du contact masqués. */
  linkedin: string;
}

/** Informations générales du site, réutilisées dans le hero, le contact et les balises SEO. */
export const site: Site = {
  name: 'Antoine Morlay',
  title: 'Antoine Morlay · Développeur full stack',
  description:
    'Antoine Morlay, développeur full stack en alternance chez NIU Ingénierie et étudiant à Zone01 Rouen. Applis web, jeux et bots en Go, JavaScript et Python.',
  email: 'morlayantoine@gmail.com',
  github: 'https://github.com/Yssnogood',
  linkedin: '',
};

/** Préfixe un chemin interne avec la base du site (`/Portefolio`). */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
