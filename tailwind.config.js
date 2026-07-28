/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    'D:/wababa-landing/**/*.html',
    'D:/wababa-landing/**/*.js',
  ],
  safelist: [
    // journey stepper dot states
    'bg-primary', 'border-primary', 'text-primary-foreground', 'scale-110', 'shadow-lg', 'shadow-primary/20',
    'bg-background', 'border-border', 'text-muted-foreground', 'text-primary',
    // workflow card states
    'ring-1', 'ring-primary/20', 'scale-[1.02]', 'opacity-80', 'border-border/60',
    'border-amber-500', 'ring-amber-500/20', 'bg-amber-500', 'text-white',
    'bg-amber-500/10', 'text-amber-600', 'bg-green-500/10', 'text-green-600',
    'bg-secondary',
    // fill bars
    'w-full', 'w-0', 'bg-amber-500',
    // faq accordion
    'max-h-40', 'max-h-0', 'border-t', 'border-border/50', 'rotate-180',
    // mobile menu / visibility
    'hidden', 'flex',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "panel-border": "var(--panel-border)",
        "panel-border-strong": "var(--panel-border-strong)",
        "wa-green": "var(--wa-green)",
        "wa-green-soft": "var(--wa-green-soft)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          foreground: "var(--warning-foreground)",
        },
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        elegant: "var(--shadow-elegant)",
        glow: "var(--shadow-glow)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        pulse: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
        "fade-in-up": {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: 0, transform: "scale(0) rotate(-180deg)" },
          to: { opacity: 1, transform: "scale(1) rotate(0deg)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "scale-in": "scale-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      },
    },
  },
  plugins: [],
}
