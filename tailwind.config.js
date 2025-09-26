// tailwind.config.js
module.exports = {
   darkMode: "class", 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // adjust if needed
  ],
  theme: {
    extend: {
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-5%)" },      // start a bit above
      "55%": { transform: "translateY(9000%)" },     // small pause at bottom
      "100%": { transform: "translateY(-5%)" },  
        },
      },
      animation: {
        scan: "scan 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
