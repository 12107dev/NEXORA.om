/**
 * Privacy-friendly analytics placeholder.
 *
 * Disabled by default. To enable a cookieless provider such as Plausible
 * (or self-hosted Plausible / Umami-compatible script), set in `.env`:
 *
 *   VITE_ANALYTICS_DOMAIN=nexora.om
 *   VITE_ANALYTICS_SRC=https://plausible.io/js/script.tagged-events.js   (optional)
 *
 * No cookies, no personal data, and Do-Not-Track is respected.
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: ((event: string, options?: { props?: Props }) => void) & { q?: unknown[] };
  }
}

let enabled = false;

export function initAnalytics() {
  const domain = import.meta.env.VITE_ANALYTICS_DOMAIN;
  if (!domain || typeof window === 'undefined') return;
  if (navigator.doNotTrack === '1') return;

  const s = document.createElement('script');
  s.defer = true;
  s.dataset.domain = domain;
  s.src = import.meta.env.VITE_ANALYTICS_SRC || 'https://plausible.io/js/script.js';
  document.head.appendChild(s);

  window.plausible =
    window.plausible ||
    Object.assign(
      (...args: unknown[]) => {
        (window.plausible!.q = window.plausible!.q || []).push(args);
      },
      { q: [] as unknown[] },
    );
  enabled = true;
}

/** Track a custom event. Safe to call anywhere — it is a no-op when analytics is off. */
export function track(event: string, props?: Props) {
  if (!enabled) {
    if (import.meta.env.DEV) console.debug('[analytics:dev]', event, props ?? '');
    return;
  }
  window.plausible?.(event, props ? { props } : undefined);
}
