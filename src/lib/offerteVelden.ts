// Eén patroon voor HTML en server. Zowel lokale als internationale nummers.
export const telefoonPatroon = String.raw`\s*\+?(?:[\s.\/\(\)\-]*[0-9]){7,17}[\s.\/\(\)\-]*`;
export const geldigNummer = new RegExp('^' + telefoonPatroon + '$');
export const limieten = { naam: 100, telefoon: 40, bericht: 3000 } as const;
