import { ArrowUp, Instagram, Mail, MapPin } from 'lucide-react';
import { navItems, site } from '../../config/site';
import { getServices } from '../../data/services';
import { useLanguage } from '../../i18n/language';
import { Link } from '../../lib/router';
import { Logo } from '../ui/Logo';

export function Footer({ isHome }: { isHome: boolean }) {
  const { t, lang } = useLanguage();
  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const year = new Date().getFullYear();
  const heading = 'text-xs font-medium uppercase tracking-[0.2em] text-fg';

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line/[0.07] bg-elev/40">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="container relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 font-display text-lg text-fg">{t.brand.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{t.footer.blurb}</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 text-muted hover:text-fg">
                <Mail className="h-4 w-4 text-accent" /> <span dir="ltr">{site.email}</span>
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5 text-muted">
              <MapPin className="h-4 w-4 text-accent" /> {t.brand.location}
            </li>
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-muted hover:text-fg"
              >
                <Instagram className="h-4 w-4 text-accent" /> <span dir="ltr">{site.instagram.handle}</span>
                <span className="sr-only">{t.common.newTab}</span>
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label={t.footer.label} className="md:col-span-2 md:col-start-6">
          <h2 className={heading}>{t.footer.studio}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((id) => (
              <li key={id}>
                <Link href={href(id)} className="text-muted transition hover:text-fg">
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className={heading}>{t.footer.services}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {getServices(lang).map((s) => (
              <li key={s.id}>
                <Link href={href('services')} className="text-muted transition hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className={heading}>{t.footer.legal}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link href="/privacy" className="text-muted transition hover:text-fg">
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-muted transition hover:text-fg">
                {t.footer.terms}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container relative flex flex-col items-start justify-between gap-4 border-t border-line/[0.07] py-6 text-xs text-muted sm:flex-row sm:items-center">
        <p>{t.footer.rights(year)}</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 rounded-md transition hover:text-fg"
        >
          {t.footer.top} <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
