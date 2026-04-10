import type { Config } from 'tailwindcss';
import {
  ink,
  paper,
  charcoal,
  gold,
  semantic,
  fontSize,
  lineHeight,
} from './src/design/tokens';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  darkMode: ['class'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '3rem',
        xl: '4.5rem',
        '2xl': '6rem',
      },
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        ink,
        paper,
        charcoal,
        gold,
        success: semantic.success,
        warning: semantic.warning,
        error: semantic.error,
        info: semantic.info,
        // CSS-var bridge so existing component code keeps working
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
      },
      fontFamily: {
        // V4 — Misk-style: a single modern sans per script.
        //   Arabic: IBM Plex Sans Arabic (display + body)
        //   Latin:  Inter (display + body)
        //
        // Token names are preserved so legacy `font-naskh` / `font-serif`
        // references inherit the new stack automatically.
        naskh: ['var(--font-body-arabic)', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-body-arabic)', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
        serif: ['var(--font-body-latin)', 'Inter', 'system-ui', 'sans-serif'],
        body: ['var(--font-body-latin)', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body-latin)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: fontSize.xs,
        sm: fontSize.sm,
        base: fontSize.base,
        lg: fontSize.lg,
        xl: fontSize.xl,
        '2xl': fontSize['2xl'],
        '3xl': fontSize['3xl'],
        '4xl': fontSize['4xl'],
        '5xl': fontSize['5xl'],
        '6xl': fontSize['6xl'],
        '7xl': fontSize['7xl'],
        '8xl': fontSize['8xl'],
      },
      lineHeight: {
        tight: String(lineHeight.tight),
        snug: String(lineHeight.snug),
        normal: String(lineHeight.normal),
        relaxed: String(lineHeight.relaxed),
        loose: String(lineHeight.loose),
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
        tight: '-0.015em',
        normal: '0',
        wide: '0.04em',
        wider: '0.08em',
        widest: '0.18em',
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'rule-grow': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        'slow-zoom': {
          from: { transform: 'scale(1.04)' },
          to: { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 900ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 700ms ease-out both',
        'rule-grow': 'rule-grow 1000ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'slow-zoom': 'slow-zoom 1400ms cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      backgroundImage: {
        // V4 — clean white system. Gradients below are the only imagery
        // primitive until real photography is approved.
        'sand-grain': 'none',
        'ivory-fade':
          'linear-gradient(180deg, #FFFFFF 0%, #FAFAF9 100%)',
        'ink-deep':
          'linear-gradient(180deg, #004D28 0%, #002414 100%)',
        'hero-green':
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,109,58,0.08) 0%, rgba(0,109,58,0) 70%)',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(12,10,9,0.04), 0 1px 1px rgba(12,10,9,0.03)',
        card: '0 1px 3px rgba(12,10,9,0.04), 0 8px 24px -12px rgba(12,10,9,0.08)',
        lift: '0 2px 4px rgba(12,10,9,0.04), 0 24px 48px -20px rgba(12,10,9,0.14)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
