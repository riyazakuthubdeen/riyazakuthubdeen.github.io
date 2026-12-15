/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0B1426', 900: '#070E1C', 800: '#0E1A30', 700: '#16243F', 600: '#22324F' },
        paper: { DEFAULT: '#F6F4EF', 2: '#EDEAE3' },
        signal: { DEFAULT: '#22D3EE', deep: '#0E7490', soft: '#A5F3FC' },
        slate2: '#5B6578',
        violet: '#A78BFA',
        mint: '#34D399',
        amber: '#FBBF24',
        coral: '#FB7185',
        sky: '#60A5FA',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '1200px' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-100%)' } },
        shimmer: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        drift1: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(8%,6%) scale(1.15)' } },
        drift2: { '0%,100%': { transform: 'translate(0,0) scale(1.1)' }, '50%': { transform: 'translate(-10%,-4%) scale(0.95)' } },
        drift3: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(-6%,8%) scale(1.2)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 8s ease-in-out infinite',
        drift1: 'drift1 18s ease-in-out infinite',
        drift2: 'drift2 22s ease-in-out infinite',
        drift3: 'drift3 26s ease-in-out infinite',
        spinSlow: 'spinSlow 30s linear infinite',
      },
    },
  },
  plugins: [],
}
