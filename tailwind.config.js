// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
  animation: {
    flicker: 'flicker 2s infinite ease-in-out',
  },
  keyframes: {
    flicker: {
      '0%, 100%': {
        transform: 'translateX(0) scale(1)',
        opacity: '1',
      },
      '10%': {
        transform: 'translateX(-1px) scale(1.02)',
        opacity: '0.92',
      },
      '20%': {
        transform: 'translateX(1px) scale(0.98)',
        opacity: '0.85',
      },
      '35%': {
        transform: 'translateX(-0.5px) scale(1.01)',
        opacity: '0.9',
      },
      '50%': {
        transform: 'translateX(0.8px) scale(1.03)',
        opacity: '0.75',
      },
      '65%': {
        transform: 'translateX(-1px) scale(0.96)',
        opacity: '0.88',
      },
      '80%': {
        transform: 'translateX(0.3px) scale(1)',
        opacity: '0.93',
      },
      '90%': {
        transform: 'translateX(-0.2px) scale(1.02)',
        opacity: '0.98',
      },
    },
  },


      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        robotoCondensed: ['"Roboto Condensed"', 'sans-serif'],
        gfs: ['"GFS Didot"', 'serif'],
      },
      colors: {
        primary: "#1e40af", // blu scuro
        accent: "#eab308",  // giallo oro
      },
    },
  },
  plugins: [],
};
