// Realisaties-sectie. Alle kaarten tonen werffoto's van Bilto, behalve het
// pleisterwerk (tijdelijk beeld: vervang het zodra er een projectfoto is, enkel
// `image.src` moet ernaar wijzen). Geen kabelwerken: daar zijn geen foto's van.
//
// Een plaatsnaam staat er enkel bij als de gemeente bevestigd is. Zo'n project
// kan een eigen pagina krijgen (src/content/projecten/) via `href`.
export const galleryFilters = [
  { label: 'Alles', value: 'alles' },
  { label: 'Dakwerken', value: 'dakwerken' },
  { label: 'Gevelwerken', value: 'gevelwerken' },
  { label: 'Renovatie', value: 'renovatie' },
  { label: 'Pleisterwerken', value: 'pleisterwerken' },
] as const;

interface GalleryItem {
  title: string;
  category: string;
  image: { label: string; ratio: '4:3'; src: string };
  href?: string;
  illustratie?: boolean;
  // Met tekst wordt de kaart op desktop twee kolommen breed (foto links, tekst
  // rechts). Eén brede kaart + 7 gewone vult de drie rijen; bij een negende
  // kaart mag `tekst` weg.
  tekst?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    title: 'Gevelisolatie met crepi in Zwijnaarde',
    category: 'gevelwerken',
    image: { label: 'Woning in Zwijnaarde met nieuwe lichte crepi en donkere plint', ratio: '4:3' as const, src: '/images/realisaties/zwijnaarde-crepi-resultaat.jpg' },
    href: '/realisaties/gevelisolatie-crepi-zwijnaarde',
    tekst: 'Van rode baksteen naar buitenisolatie met een lichte crepi. Bekijk elke stap in foto\'s.',
  },
  {
    title: 'Nieuwe dakpannen',
    category: 'dakwerken',
    image: { label: 'Dak met nieuwe donkere dakpannen, rechts nog de panlatten', ratio: '4:3' as const, src: '/images/realisaties/nieuwe-dakpannen.jpg' },
  },
  {
    title: 'Dak en achtergevel van een rijwoning',
    category: 'renovatie',
    image: { label: 'Rijwoning met nieuw onderdak, dakraam en isolatieplaten op de achtergevel', ratio: '4:3' as const, src: '/images/realisaties/dak-gevelrenovatie-rijwoning.jpg' },
  },
  {
    title: 'Dakrenovatie',
    category: 'dakwerken',
    image: { label: 'Dakrenovatie', ratio: '4:3' as const, src: '/images/realisaties/dakrenovatie-lokeren.jpg' },
  },
  {
    title: 'Crepi in grijs',
    category: 'gevelwerken',
    image: { label: 'Grijze crepi met korrelstructuur rond de raamopening', ratio: '4:3' as const, src: '/images/realisaties/crepi-grijs.jpg' },
  },
  {
    title: 'Gevelisolatie met crepi',
    category: 'gevelwerken',
    image: { label: 'Gevelisolatie met crepi', ratio: '4:3' as const, src: '/images/realisaties/gevelisolatie-gent.jpg' },
  },
  {
    title: 'Crepi-afwerking nieuwbouw',
    category: 'gevelwerken',
    image: { label: 'Crepi-afwerking nieuwbouw', ratio: '4:3' as const, src: '/images/realisaties/crepi-waasland.jpg' },
  },
  {
    title: 'Pleisterwerk binnenafwerking',
    illustratie: true,
    category: 'pleisterwerken',
    image: { label: 'Pleisterwerk binnenafwerking', ratio: '4:3' as const, src: '/images/realisaties/pleisterwerk-aalst.jpg' },
  },
];

// Voor/na-vergelijking — vervanging van de dakbedekking. Tijdelijke
// illustratie (hetzelfde pand, gelijk uitgelijnd op het dak na); vervangen
// door voor/na-foto's van één werf zodra die er zijn.
export const beforeAfter = {
  title: 'Voor & na — illustratie van een dakrenovatie',
  hint: 'Sleep de lijn om te vergelijken',
  before: { label: 'VOOR', src: '/images/realisaties/dakrenovatie-voor.jpg' },
  after: { label: 'NA', src: '/images/realisaties/dakrenovatie-na.jpg' },
};
