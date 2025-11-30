module.exports = {
  theme: {
    extend: {
      fontFamily: {
        mont: ["Montserrat", "sans-serif"],
        ral: ["Raleway", "sans-serif"],
      },
      colors: {
        primary: "#03C8FE",
        graytext: "#4F4F4F",
      },
    },
  },
  // ...
}
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        hoverLogo: {
          '0%, 100%': { transform: 'rotate(0deg) translateY(0px)' },
          '25%': { transform: 'rotate(5deg) translateY(-3px)' },
          '50%': { transform: 'rotate(-5deg) translateY(-5px)' },
          '75%': { transform: 'rotate(3deg) translateY(-2px)' },
        },
      },
      animation: {
        hoverLogo: 'hoverLogo 1.5s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}
