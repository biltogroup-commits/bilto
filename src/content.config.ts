import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Diensten — worden zowel als kaart op de homepage getoond
// als op hun eigen route (/{slug}) gerenderd.
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    // Optioneel: andere naam enkel voor de <title> van de dienstpagina
    // (zoekterm), zonder de kaart, het menu of de h1 te wijzigen.
    seoTitle: z.string().optional(),
    shortDescription: z.string(),
    informatief: z.boolean().default(false),
    icon: z.enum([
      'cable',
      'building',
      'roof',
      'wall',
      'trowel',
      'shield',
    ]),
    order: z.number(),
    image: z.object({
      label: z.string(),
      ratio: z.enum(['4:3', '3:4', '16:9', '1:1']),
      src: z.string().optional(),
    }),
  }),
});

// Adviesartikels (/advies/{slug}): uitleg over regels en premies, enkel op
// basis van officiële bronnen. `gecontroleerd` = datum waarop alle feiten
// opnieuw tegen de bronnen zijn nagekeken (zichtbaar + dateModified).
const artikels = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikels' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    gepubliceerd: z.coerce.date(),
    gecontroleerd: z.coerce.date(),
    diensten: z.array(z.string()).default([]),
    // Vast bovenaan in het Advies-blok op de homepage, ook als er nieuwere
    // artikels bijkomen (één artikel tegelijk).
    uitgelicht: z.boolean().default(false),
    bronnen: z.array(z.object({ titel: z.string(), url: z.url() })).min(1),
  }),
});

// Projecten (/realisaties/{slug}): echte werven met eigen foto's per stap.
// Enkel de gemeente, nooit een adres of een klantnaam.
const projecten = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projecten' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    gemeente: z.string(),
    diensten: z.array(z.string()).min(1),
    foto: z.object({ src: z.string(), alt: z.string() }),
    stappen: z.array(z.object({ titel: z.string(), tekst: z.string(), src: z.string(), alt: z.string() })).min(1),
  }),
});

export const collections = { services, artikels, projecten };
