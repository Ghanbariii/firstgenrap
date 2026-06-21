/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0B0D",
        surface: "#16151B",
        line: "#2A2830",
        ink: "#F2F0EA",
        muted: "#8B8791",
        heat: "#FF3D6E",
        acid: "#C8FF4D",
        tape: "#FFD23F",
      },
      fontFamily: {
        // Hero Title → Estedad ExtraBold (800)
        title: ["Estedad", "sans-serif"],
        // Section Title → Estedad Bold (700)
        subtitle: ["Estedad", "sans-serif"],
        // Card Title / Paragraph / Caption → Peyda
        body: ["Peyda", "sans-serif"],
        caption: ["Peyda", "sans-serif"],
        // اعداد بزرگ (01, 02...)
        numeral: ['"Bebas Neue"', "sans-serif"],
        // متن انگلیسی
        en: ['"Space Grotesk"', "sans-serif"],
      },
      fontWeight: {
        light: "300",
        regular: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "900",
      },
      letterSpacing: {
        tightest: "-0.04em",
        wide2: "0.18em",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.5s ease-out both",
        pulseSoft: "pulseSoft 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
