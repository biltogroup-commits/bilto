// Elke pagina start zonder iframe. Toestemming geldt alleen voor deze kaart.
export function initMap() {
  const map = document.querySelector<HTMLElement>('[data-map]');
  const frame = map?.querySelector<HTMLElement>('[data-map-frame]');
  const info = map?.querySelector<HTMLElement>('[data-map-info]');
  const toggle = map?.querySelector<HTMLButtonElement>('[data-map-toggle]');
  if (!map || !frame || !info || !toggle) return;

  // De vorige cookiemelding bewaarde de keuze tussen bezoeken.
  try {
    localStorage.removeItem('bilto-consent');
  } catch {
    // De kaart werkt ook als de browser opslag blokkeert.
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const current = frame.querySelector('iframe');
    if (current) {
      current.remove();
      info.hidden = false;
      toggle.textContent = 'Kaart laden';
      toggle.setAttribute('aria-expanded', 'false');
      return;
    }
    const iframe = document.createElement('iframe');
    iframe.src = map.dataset.src!;
    iframe.title = map.dataset.title!;
    iframe.referrerPolicy = 'no-referrer';
    iframe.className = 'block aspect-video w-full border-0';
    info.hidden = true;
    frame.append(iframe);
    toggle.textContent = 'Kaart sluiten en toestemming intrekken';
    toggle.setAttribute('aria-expanded', 'true');
  });
}
