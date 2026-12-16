import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../i18n/language';
import { useTheme } from '../../lib/theme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useLanguage();
  const label = theme === 'dark' ? t.toggles.toLight : t.toggles.toDark;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-line/10 text-muted transition hover:border-accent/40 hover:text-fg"
    >
      <Sun
        className={`absolute h-4 w-4 transition-all duration-500 ${theme === 'light' ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}
      />
      <Moon
        className={`absolute h-4 w-4 transition-all duration-500 ${theme === 'dark' ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'}`}
      />
    </button>
  );
}
