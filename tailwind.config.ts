import type { Config } from 'tailwindcss';

// Colours are defined once as CSS variables in app/globals.css and exposed
// here by name, so components say what a colour is for, not what it is.
const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        sheet: 'var(--sheet)',
        panel: 'var(--panel)',
        ink: 'var(--ink)',
        graphite: 'var(--graphite)',
        quiet: 'var(--quiet)',
        rule: 'var(--rule)',
        line: 'var(--line)',
        ok: 'var(--ok)',
        warn: 'var(--warn)',
        focus: 'var(--focus)',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '72rem',
        prose: '40rem',
      },
    },
  },
  plugins: [],
};

export default config;
