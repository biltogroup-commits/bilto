// De afspraken die we zelf met de klant maken.
export const comparison = {
  heading: 'Wat je van Bilto mag verwachten',
  columnLeft: 'Onze aanpak',
  columnRight: 'Wat betekent dat voor jou?',
  rows: [
    {
      bilto: 'Plaatsbezoek',
      uitleg: 'We bekijken de werf en meten op voor we een prijs voorstellen.',
    },
    {
      bilto: 'Duidelijke offerte',
      uitleg: 'Je ziet welke werken inbegrepen zijn en wat elke post kost.',
    },
    {
      bilto: 'Eén planning',
      uitleg: 'We stemmen de verschillende werken op elkaar af.',
    },
    {
      bilto: 'Direct contact',
      uitleg: 'Met vragen over de werken kan je rechtstreeks bij de zaakvoerder terecht.',
    },
    {
      bilto: 'Samen opleveren',
      uitleg: 'We overlopen het resultaat met jou en blijven bereikbaar voor vragen.',
    },
  ],
} as const;
