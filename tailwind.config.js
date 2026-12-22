/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#29C7D8',
        sky: '#38A8F5',
        navy: '#0F2747',
        carbon: '#0B0D10',
        gold: '#D4A238',
        pitch: '#4CC948',
        bg: '#F6F9FB',
        surface: '#FFFFFF',
        border: '#DCE6EC',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
