/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Dark mode
        bg: "#0B0B0D",
        surface: "#16151B",
        line: "#2A2830",
        ink: "#F2F0EA",
        muted: "#8B8791",
        heat: "#FF3D6E",
        acid: "#C8FF4D",
        tape: "#FFD23F",
        // Light mode
        "light-bg": "#D9D3C7", // بژ تیره
        "light-surface": "#E8E1D6", // کِرِم میانه
        "light-surface2": "#C8BFB0", // خاکستری گرم تیره
        "light-line": "#C8BFB0", // خط تیره‌تر
        "light-ink": "#1A1610",
        "light-muted": "#5A5248",
        "light-accent": "#D90429", // قرمز اصلی (هاور / نزولی) — معادل heat در دارک‌مود
        "light-warning": "#CA8A04", // زرد/کهربایی (برچسب NEW) — معادل tape در دارک‌مود
        "light-success": "#16A34A", // سبز (صعودی) — معادل acid در دارک‌مود
      },
      fontFamily: {
        title: ["Estedad", "sans-serif"],
        subtitle: ["Estedad", "sans-serif"],
        body: ["Peyda", "sans-serif"],
        caption: ["Peyda", "sans-serif"],
        numeral: ['"Bebas Neue"', "sans-serif"],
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
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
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
