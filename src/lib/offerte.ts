// Verzending van een offerteaanvraag — los van de HTTP-afhandeling in
// src/pages/api/offerte.ts, zodat het kanaal hier kan wisselen zonder de
// route of de bedankpagina aan te raken.
//
// Kanaal: Resend (EU), domein bilto-group.be. Env vars (Vercel, Production):
//   RESEND_API_KEY  aangemaakt via Vercel → Integrations → Resend
//   OFFERTE_KOPIE   optioneel: extra adres(sen), komma-gescheiden, dat elke
//                   aanvraag als verborgen kopie (bcc) krijgt — reserve voor
//                   als het hoofdadres een tijd geen mail ontvangt.
import { getCollection } from 'astro:content';
import { company } from '../data/company';

export interface OfferteAanvraag {
  naam: string;
  telefoon: string;
  type: string;
  bericht: string;
  pagina: string;
}

const AFZENDER = 'Bilto website <noreply@bilto-group.be>';
const ONTVANGER = company.email;

function kopieAdressen(): string[] {
  return (process.env.OFFERTE_KOPIE ?? '')
    .split(',')
    .map((adres) => adres.trim())
    .filter((adres) => adres.includes('@'));
}

// Alleen gekende pagina’s en dienstnamen in de mail, nooit vrije URL’s
// of queryparameters. De formulierpagina zegt niets over het eerste bezoek.
async function formulierInfo({ type, pagina }: OfferteAanvraag) {
  if (pagina.length > 1 && pagina.endsWith('/')) pagina = pagina.slice(0, -1);
  const diensten = await getCollection('services');
  const dienst = diensten.find((item) => item.id === type)?.data.title ?? '-';
  const bekend = pagina === '/' ||
    diensten.some((item) => pagina === '/' + item.id) ||
    (pagina.startsWith('/realisaties/') &&
      (await getCollection('projecten')).some((item) => pagina === '/realisaties/' + item.id));
  return { dienst, pad: bekend ? pagina : '-' };
}

/**
 * Bezorgt de aanvraag bij Bilto. Geeft `true` terug alleen als Resend de
 * mail aanvaard heeft — de bedankpagina belooft enkel dan een terugbelactie.
 */
export async function verstuurAanvraag(aanvraag: OfferteAanvraag): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[offerte] NIET verstuurd: RESEND_API_KEY ontbreekt');
    return false;
  }

  try {
    const { dienst, pad } = await formulierInfo(aanvraag).catch(() => {
      // De aanvraag zelf blijft bruikbaar als de contentcollectie niet beschikbaar is.
      console.warn('[offerte] Dienst en formulierpagina niet beschikbaar');
      return { dienst: '-', pad: '-' };
    });
    const tekst = [
      `Naam: ${aanvraag.naam}`,
      `Telefoon: ${aanvraag.telefoon}`,
      `Dienst: ${dienst}`,
      `Formulierpagina: ${pad}`,
      '',
      'Bericht:',
      aanvraag.bericht || '-',
      '',
      '— Verstuurd via het offerteformulier op www.bilto-group.be',
    ].join('\n');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: AFZENDER,
        to: ONTVANGER,
        ...(kopieAdressen().length > 0 && { bcc: kopieAdressen() }),
        subject: `Offerteaanvraag: ${aanvraag.naam} (${dienst})`,
        text: tekst,
      }),
    });
    if (!res.ok) {
      console.error('[offerte] NIET verstuurd: Resend', res.status, await res.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error('[offerte] NIET verstuurd:', error);
    return false;
  }
}
