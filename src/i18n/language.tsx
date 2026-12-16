import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ui, type UI } from './ui';

export type Lang = 'en' | 'ar';
export const LANG_KEY = 'nexora-lang';

type Ctx = { lang: Lang; dir: 'ltr' | 'rtl'; t: UI; toggle: () => void; setLang: (l: Lang) => void };

const LanguageContext = createContext<Ctx>({
  lang: 'en',
  dir: 'ltr',
  t: ui.en,
  toggle: () => {},
  setLang: () => {},
});

function readInitial(): Lang {
  // index.html applies the saved / ?lang= choice before first paint.
  return document.documentElement.lang === 'ar' ? 'ar' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitial);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* storage unavailable */
    }
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute('content', ui[lang].meta.description);
  }, [lang, dir]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);
  const value = useMemo(() => ({ lang, dir, t: ui[lang], toggle, setLang }) as Ctx, [lang, dir, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
