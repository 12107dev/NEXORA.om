import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { LanguageProvider, useLanguage } from './i18n/language';
import { ThemeProvider } from './lib/theme';
import { usePathname } from './lib/router';
import { track } from './lib/analytics';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

function Shell() {
  const raw = usePathname();
  const { t } = useLanguage();
  const path = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  const isHome = path === '/' || path === '/index.html';

  useEffect(() => {
    document.title = isHome
      ? t.meta.title
      : path === '/privacy'
        ? t.meta.privacyTitle
        : path === '/terms'
          ? t.meta.termsTitle
          : t.meta.notFoundTitle;
  }, [path, isHome, t]);

  useEffect(() => {
    track('pageview', { path });
  }, [path]);

  let page;
  if (isHome) page = <HomePage />;
  else if (path === '/privacy') page = <LegalPage kind="privacy" />;
  else if (path === '/terms') page = <LegalPage kind="terms" />;
  else page = <NotFoundPage />;

  return (
    <>
      <Navbar isHome={isHome} />
      <main id="main">{page}</main>
      <Footer isHome={isHome} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        {/* "user" respects the OS reduced-motion setting for every Framer Motion animation */}
        <MotionConfig reducedMotion="user">
          <Shell />
        </MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}
