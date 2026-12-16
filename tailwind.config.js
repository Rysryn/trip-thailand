/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Gulf-night navy: all text, mastheads and primary controls
        ink: {
          50: '#F1F4F7',
          100: '#E2E8EE',
          200: '#C9D2DC',
          300: '#A6B3C1',
          400: '#7C8DA0',
          500: '#5C6E83',
          600: '#435468',
          700: '#2E3F55',
          800: '#1B2D44',
          900: '#0F2036',
        },
        // Enamel-sign white with a cool green cast: page surfaces
        chalk: {
          50: '#FCFDFC',
          100: '#F5F8F6',
          200: '#EAF0EE',
          300: '#DAE3E0',
        },
        // City line colours. Each city on the route owns one.
        taxi: { // Bangkok
          50: '#FEF1F6', 100: '#FCDCE9', 200: '#F9B8D2', 300: '#F58BB5', 400: '#EE5A93',
          500: '#E5307F', 600: '#C41E69', 700: '#9E1654', 800: '#7A1141', 900: '#5A0C30',
        },
        gulf: { // Pattaya
          50: '#E9F7F8', 100: '#C8EAED', 200: '#98D6DC', 300: '#5FBBC5', 400: '#2FA1AF',
          500: '#0C8A99', 600: '#0A7280', 700: '#085B66', 800: '#064852', 900: '#04353D',
        },
        pine: { // Bang Saen
          50: '#EDF7F0', 100: '#D2EBDA', 200: '#A5D6B6', 300: '#72BC8F', 400: '#46A06B',
          500: '#2F8F5B', 600: '#247349', 700: '#1B5937', 800: '#144328', 900: '#0E301C',
        },
        mangosteen: { // Si Racha & Ang Sila
          50: '#F5EFFA', 100: '#E7D9F3', 200: '#CDB0E6', 300: '#B088D6', 400: '#9461C4',
          500: '#7C47A8', 600: '#653A8C', 700: '#4F2D6E', 800: '#3B2153', 900: '#2A173B',
        },
        // Road-sign yellow: notices, warnings and highlights
        saffron: {
          50: '#FFF8E1', 100: '#FEEDB0', 200: '#FCDD7D', 300: '#F9CC4A', 400: '#F6BE2C',
          500: '#E9A80F', 600: '#B98200', 700: '#8C6200', 800: '#6B4A00', 900: '#4A3300',
        },
      },
      fontFamily: {
        // Signage condensed for headings and numerals
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        // Thai government typeface, reads well at small sizes
        sans: ['"Sarabun"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'lift': '0 18px 40px -12px rgba(15, 32, 54, 0.45)',
      },
      keyframes: {
        pop: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(24px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        pop: 'pop 180ms ease-out',
        'slide-in': 'slideIn 200ms ease-out',
      },
    },
  },
  plugins: [],
}
