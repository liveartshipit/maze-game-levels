module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(220, 10%, 30%)",
        input: "hsl(220, 10%, 30%)",
        ring: "hsl(308, 80%, 55%)",
        background: "hsl(225, 70%, 6%)",
        foreground: "hsl(180, 90%, 65%)",
        primary: {
          DEFAULT: "hsl(180, 90%, 65%)",
          foreground: "hsl(225, 70%, 6%)",
        },
        secondary: {
          DEFAULT: "hsl(180, 60%, 50%)",
          foreground: "hsl(225, 70%, 6%)",
        },
        tertiary: {
          DEFAULT: "hsl(308, 80%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        neutral: {
          DEFAULT: "hsl(210, 15%, 10%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        success: {
          DEFAULT: "hsl(145, 70%, 50%)",
          foreground: "hsl(225, 70%, 6%)",
        },
        warning: {
          DEFAULT: "hsl(45, 100%, 55%)",
          foreground: "hsl(225, 70%, 6%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        muted: {
          DEFAULT: "hsl(220, 12%, 20%)",
          foreground: "hsl(220, 8%, 65%)",
        },
        accent: {
          DEFAULT: "hsl(220, 12%, 20%)",
          foreground: "hsl(180, 90%, 65%)",
        },
        popover: {
          DEFAULT: "hsl(225, 70%, 6%)",
          foreground: "hsl(180, 90%, 65%)",
        },
        card: {
          DEFAULT: "hsl(210, 15%, 10%)",
          foreground: "hsl(0, 0%, 98%)",
        },
        gray: {
          50: "hsl(0, 0%, 98%)",
          100: "hsl(220, 10%, 93%)",
          200: "hsl(220, 8%, 80%)",
          300: "hsl(220, 8%, 65%)",
          400: "hsl(220, 7%, 50%)",
          500: "hsl(220, 8%, 40%)",
          600: "hsl(220, 10%, 30%)",
          700: "hsl(220, 12%, 20%)",
          800: "hsl(220, 15%, 12%)",
          900: "hsl(225, 18%, 7%)",
        },
        hero: {
          text: "hsl(0, 0%, 98%)",
        },
        navbar: {
          text: "hsl(180, 80%, 65%)",
        },
        cta: {
          primary: {
            DEFAULT: "hsl(180, 90%, 60%)",
            foreground: "hsl(225, 70%, 6%)",
          },
          secondary: {
            DEFAULT: "transparent",
            foreground: "hsl(180, 90%, 60%)",
          },
        },
      },
      fontFamily: {
        sans: ['"Nunito Sans"', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(180, 90%, 60%) 0%, hsl(308, 80%, 55%) 100%)',
        'gradient-2': 'linear-gradient(135deg, hsl(145, 65%, 55%) 0%, hsl(180, 85%, 60%) 100%)',
        'button-border-gradient': 'linear-gradient(90deg, hsl(180, 90%, 60%), hsl(308, 80%, 55%))',
      },
    },
  },
  plugins: [],
};
