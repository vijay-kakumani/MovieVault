/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F3F0E8',
          dark: '#E8E4D9',
          card: '#FAF8F5',
          muted: '#E0DDD4',
        },
        ink: {
          DEFAULT: '#111111',
          muted: '#555555',
          light: '#888888',
          subtle: '#B0B0B0',
        },
        accent: {
          yellow: '#F5C518',
          'yellow-hover': '#E0B310',
        }
      },
      fontFamily: {
        serif: ['"DM Serif Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'brutal-sm': '2px 2px 0px 0px #111111',
        'brutal': '3px 3px 0px 0px #111111',
        'brutal-lg': '5px 5px 0px 0px #111111',
        'brutal-xl': '8px 8px 0px 0px #111111',
      },
      borderRadius: {
        'none': '0px',
      }
    },
  },
  plugins: [],
}
