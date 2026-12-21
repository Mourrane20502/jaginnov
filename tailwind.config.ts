import type { Config } from 'tailwindcss';

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#EEF8F9',
          100: '#D5EEF0',
          200: '#AEDDE2',
          300: '#7DC5CD',
          400: '#4AA8B4',
          500: '#2A929F',
          600: '#1A7F8E',
          700: '#14687C',
          800: '#0F516C',
          900: '#0B3C5D',
        },
        sand: {
          50: '#F7F4EE',
          100: '#EFE9DD',
          200: '#E2D8C4',
          300: '#D2C3A6',
          400: '#BDA982',
          500: '#A68F65',
          600: '#8A7450',
          700: '#6E5C41',
          800: '#544634',
          900: '#3B3126',
        },
        sun: {
          50: '#FEF7EA',
          100: '#FDEBCB',
          200: '#FAD696',
          300: '#F7C068',
          400: '#F4B14F',
          500: '#F2A541',
          600: '#D98A22',
          700: '#B36C17',
          800: '#8C5314',
          900: '#6B3F12',
        },
        ink: {
          500: '#5B6B76',
          600: '#43535F',
          700: '#2B3B47',
          800: '#1A2832',
          900: '#0F1B24',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.5rem, 1.6rem + 4.5vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        h2: ['clamp(1.875rem, 1.4rem + 2.2vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        h3: ['clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        lead: ['clamp(1.0625rem, 1rem + 0.4vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 60, 93, 0.04), 0 4px 12px rgba(11, 60, 93, 0.06), 0 16px 32px -8px rgba(11, 60, 93, 0.08)',
        'card-hover':
          '0 2px 4px rgba(11, 60, 93, 0.05), 0 12px 24px rgba(11, 60, 93, 0.1), 0 32px 56px -12px rgba(11, 60, 93, 0.18)',
        glow: '0 0 0 1px rgba(26, 127, 142, 0.18), 0 8px 24px rgba(26, 127, 142, 0.22), 0 24px 64px -12px rgba(26, 127, 142, 0.35)',
        'glow-sun': '0 6px 20px rgba(242, 165, 65, 0.35), 0 18px 40px -10px rgba(242, 165, 65, 0.45)',
      },
      borderRadius: {
        card: '1.25rem',
      },
      maxWidth: {
        content: '1200px',
      },
      backgroundImage: {
        grain,
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(10px)', opacity: '0.6' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '100%': { transform: 'scale(2.8)', opacity: '0' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        dash: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-24' },
        },
      },
      animation: {
        kenburns: 'kenburns 12s ease-in-out infinite alternate',
        wave: 'wave 18s linear infinite',
        'wave-slow': 'wave 32s linear infinite',
        marquee: 'marquee 36s linear infinite',
        'gradient-shift': 'gradient-shift 14s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'bounce-soft': 'bounce-soft 1.8s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        dash: 'dash 1.4s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
