/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        void: "rgb(var(--color-void) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        raised: "rgb(var(--color-raised) / <alpha-value>)",
        line: "var(--color-line)",
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        mute: "rgb(var(--color-mute) / <alpha-value>)",
        gold: "rgb(var(--color-gold) / <alpha-value>)",
        flare: "rgb(var(--color-flare) / <alpha-value>)",
        mist: "rgb(var(--color-mist) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["Outfit", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      letterSpacing: {
        mega: "0.18em",
      },
      boxShadow: {
        glow: "0 0 80px rgba(var(--color-gold), 0.12)",
        card: "var(--shadow-card)",
      },
    },
  },
  plugins: [],
};
