/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0a1128",
          800: "#0f1b3d",
          700: "#14244f",
          600: "#1b2f66"
        },
        accent: {
          red: "#ff4d4f",
          amber: "#ffb020",
          green: "#34d399"
        }
      },
      boxShadow: {
        glow: "0 0 30px rgba(59, 130, 246, 0.15)"
      }
    }
  },
  plugins: []
};
