/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        surface: '#0A0A0A',
        neon: {
          cyan: '#00F3FF',
          magenta: '#FF00FF',
          orange: '#FF4D00',
          lime: '#CCFF00',
          green: '#39FF14',
          pink: '#FF6EC7',
          red: '#FF3131',
          blue: '#1F51FF',
          purple: '#9D00FF',
          yellow: '#FFFF00',
          teal: '#00FFCC',
          coral: '#FF6B6B',
          mint: '#3EB489',
          gold: '#FFD700',
          fuchsia: '#FF00AA',
          violet: '#8A2BE2',
        },
      },
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        sans: ['Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
