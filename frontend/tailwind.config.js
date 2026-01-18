/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bold Red Theme
        busta: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626', // Primary red
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        // Gold Accent
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24', // Primary gold accent
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        // Dark backgrounds
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Russo One', 'Impact', 'sans-serif'],
      },
      animation: {
        'pulse-red': 'pulse-red 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-gold': 'glow-gold 2s ease-in-out infinite alternate',
        'explode': 'explode 0.6s ease-out forwards',
        'shake': 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
        'slide-up': 'slide-up 0.4s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'mega-pulse': 'mega-pulse 1s ease-in-out infinite',
        'fire': 'fire 0.8s ease-in-out infinite',
        'counter': 'counter 0.3s ease-out',
        'boom': 'boom 0.4s ease-out',
      },
      keyframes: {
        'pulse-red': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 0 0 rgba(220, 38, 38, 0.7)'
          },
          '50%': {
            opacity: '0.8',
            boxShadow: '0 0 20px 10px rgba(220, 38, 38, 0)'
          },
        },
        'glow-gold': {
          '0%': {
            boxShadow: '0 0 5px #fbbf24, 0 0 10px #fbbf24, 0 0 15px #fbbf24',
            textShadow: '0 0 5px #fbbf24'
          },
          '100%': {
            boxShadow: '0 0 10px #fbbf24, 0 0 20px #fbbf24, 0 0 30px #fbbf24',
            textShadow: '0 0 10px #fbbf24, 0 0 20px #fbbf24'
          },
        },
        'explode': {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shake': {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'mega-pulse': {
          '0%, 100%': {
            transform: 'scale(1)',
            filter: 'brightness(1)'
          },
          '50%': {
            transform: 'scale(1.05)',
            filter: 'brightness(1.3)'
          },
        },
        'fire': {
          '0%, 100%': {
            textShadow: '0 0 5px #dc2626, 0 0 10px #dc2626, 0 0 15px #f97316, 0 0 20px #f97316'
          },
          '50%': {
            textShadow: '0 0 10px #dc2626, 0 0 20px #dc2626, 0 0 30px #f97316, 0 0 40px #f97316'
          },
        },
        'counter': {
          '0%': { transform: 'scale(1.3)', color: '#fbbf24' },
          '100%': { transform: 'scale(1)', color: 'inherit' },
        },
        'boom': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.5)', opacity: '0.5' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'busta-gradient': 'linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #450a0a 100%)',
        'gold-gradient': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
        'mega-gradient': 'linear-gradient(135deg, #fbbf24 0%, #dc2626 50%, #7f1d1d 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0f172a 0%, #020617 100%)',
      },
    },
  },
  plugins: [],
}
