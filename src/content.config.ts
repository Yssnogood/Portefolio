import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Un fichier Markdown par projet dans `src/content/projects/`.
 * Ajouter un projet = ajouter un fichier (voir README).
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: z.enum(['Web', 'Jeux', 'Bots']),
      description: z.string(),
      tags: z.array(z.string()),
      /** Capture d'écran, chemin relatif au fichier Markdown. Facultative pour les projets à visuel dédié (GraphQL). */
      image: image().optional(),
      /** Texte alternatif de l'image. Par défaut : « Capture de <name> ». */
      imageAlt: z.string().optional(),
      repo: z.url(),
      demo: z.url().optional(),
      /** Mis en avant dans la section « Projets à la une ». */
      featured: z.boolean().default(false),
      /** Ordre d'affichage (croissant). */
      order: z.number(),
      /** Ton rôle sur un projet de groupe. Affiché seulement s'il est rempli. */
      role: z.string().optional(),
      /** Petite étiquette au-dessus du titre des cartes à la une (ex. « Web · projet de groupe »). */
      label: z.string().optional(),
    }),
});

export const collections = { projects };
