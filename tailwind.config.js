/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'var(--bg)',
          raise: 'var(--bg-raise)',
          float: 'var(--bg-float)',
          subtle: 'var(--bg-subtle)',
        },
        border: {
          DEFAULT: 'var(--border)',
          md: 'var(--border-md)',
          hi: 'var(--border-hi)',
        },
        green: {
          DEFAULT: 'var(--green)',
          hi: 'var(--green-hi)',
          lo: 'var(--green-lo)',
          glow: 'var(--green-glow)',
        },
        orange: {
          DEFAULT: 'var(--orange)',
          lo: 'var(--orange-lo)',
        },
        blue: {
          DEFAULT: 'var(--blue)',
          lo: 'var(--blue-lo)',
        },
        purple: {
          DEFAULT: 'var(--purple)',
          lo: 'var(--purple-lo)',
        },
        rose: {
          DEFAULT: 'var(--rose)',
          lo: 'var(--rose-lo)',
        },
        txt: {
          DEFAULT: 'var(--txt)',
          2: 'var(--txt-2)',
          3: 'var(--txt-3)',
        }
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
        degheest: ['Degheest', 'Syne', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      fontSize: {
        'f-xs': '0.72rem',
        'f-sm': '0.82rem',
        'f-md': '0.92rem',
        'f-lg': '1.05rem',
      },
      spacing: {
        'sec': '110px',
      },
      borderRadius: {
        'r': '12px',
        'r-lg': '18px',
      }
    },
  },
  plugins: [],
}

