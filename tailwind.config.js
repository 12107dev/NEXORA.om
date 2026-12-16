/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1240px' },
    },
    extend: {
      colors: {
        bg: token('bg'),
        elev: token('elev'),
        surface: token('surface'),
        fg: token('fg'),
        muted: token('muted'),
        line: token('line'),
        accent: token('accent'),
        cyan: token('cyan'),
        navy: token('navy'),
      },
      fontFamily: {
        // Latin fonts first; Arabic glyphs fall through to the Noto Arabic faces,
        // which only download when Arabic text is on the page (unicode-range).
        sans: ['"Inter Variable"', '"Noto Sans Arabic Variable"', 'system-ui', 'sans-serif'],
        display: ['"Sora Variable"', '"Noto Kufi Arabic Variable"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6.4vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.5rem, 2.4vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        glow: '0 0 0 1px rgb(var(--accent) / 0.25), 0 8px 40px -8px rgb(var(--accent) / 0.45)',
        card: '0 1px 0 0 rgb(var(--line) / 0.04) inset, 0 20px 60px -30px rgb(0 0 0 / 0.5)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(4%, -3%, 0) scale(1.08)' },
        },
        'drift-alt': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(-5%, 4%, 0) scale(1.05)' },
        },
        spin_slow: { to: { transform: 'rotate(360deg)' } },
        shimmer: { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
        'drift-alt': 'drift-alt 22s ease-in-out infinite',
        'spin-slow': 'spin_slow 60s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
};
