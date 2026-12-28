// Realisaties-sectie. Alle kaarten tonen werffoto's van Bilto, behalve het
// kabeltracé en het pleisterwerk (tijdelijke beelden: vervang ze zodra er een
// projectfoto is, enkel `image.src` moet ernaar wijzen).
//
// Een plaatsnaam staat er enkel bij als de gemeente bevestigd is. Zo'n project
// kan een eigen pagina krijgen (src/content/projecten/) via `href`.
export const galleryFilters = [
  { label: 'Alles', value: 'alles' },
  { label: 'Dakwerken', value: 'dakwerken' },
  { label: 'Gevelwerken', value: 'gevelwerken' },
  { label: 'Kabelwerken', value: 'kabelwerken' },
  { label: 'Renovatie', value: 'renovatie' },
  { label: 'Pleisterwerken', value: 'pleisterwerken' },
] as const;

interface GalleryItem {
  title: string;
  category: string;
  image: { label: string; ratio: '4:3'; src: string };
  href?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    title: 'Gevelisolatie met crepi in Zwijnaarde',
    category: 'gevelwerken',
    image: { label: 'Woning in Zwijnaarde met nieuwe lichte crepi en donkere plint', ratio: '4:3' as const, src: '/images/realisaties/zwijnaarde-crepi-afgewerkt.jpg' },
    href: '/realisaties/gevelisolatie-crepi-zwijnaarde',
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
    title: 'Kabeltracé nutsvoorzieningen',
    category: 'kabelwerken',
    image: { label: 'Kabeltracé nutsvoorzieningen', ratio: '4:3' as const, src: '/images/realisaties/kabeltrace-nutsvoorzieningen.jpg' },
  },
  {
    title: 'Crepi-afwerking nieuwbouw',
    category: 'gevelwerken',
    image: { label: 'Crepi-afwerking nieuwbouw', ratio: '4:3' as const, src: '/images/realisaties/crepi-waasland.jpg' },
  },
  {
    title: 'Pleisterwerk binnenafwerking',
    category: 'pleisterwerken',
    image: { label: 'Pleisterwerk binnenafwerking', ratio: '4:3' as const, src: '/images/realisaties/pleisterwerk-aalst.jpg' },
  },
];

// Voor/na-vergelijking: dezelfde woning in Zwijnaarde. De na-foto is in
// perspectief gelijkgelegd met de voor-foto, verder niet bewerkt.
export const beforeAfter = {
  title: 'Voor & na: van baksteen naar crepi in Zwijnaarde',
  hint: 'Sleep de lijn om te vergelijken',
  before: { src: '/images/realisaties/zwijnaarde-crepi-voor.jpg', alt: 'Voor: gevel in rode baksteen' },
  after: { src: '/images/realisaties/zwijnaarde-crepi-na.jpg', alt: 'Na: gevelisolatie met lichte crepi' },
  link: { label: 'Bekijk het project', href: '/realisaties/gevelisolatie-crepi-zwijnaarde' },
};
