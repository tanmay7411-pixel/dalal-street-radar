/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#080B0C",
          panel: "#0F1517",
          raised: "#141C1E"
        },
        line: "#1F2B2D",
        ink: {
          DEFAULT: "#E7F1EC",
          muted: "#7C8C89",
          faint: "#4B5A58"
        },
        gain: "#00D68F",
        loss: "#FF4757",
        amber: "#F0B90B",
        signal: "#29B6F6"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"]
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 }
        },
        pulseDot: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.4, transform: "scale(0.85)" }
        }
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        blink: "blink 1s step-end infinite",
        pulseDot: "pulseDot 1.6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
