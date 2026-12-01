/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        night: '#0B0B0C',
        surface: '#151517',
        'surface-raised': '#1D1D20',
        gold: {
          DEFAULT: '#C9A227',
          light: '#E0BA3C',
          deep: '#8C6D13',
        },
        cream: '#F2EBD9',
        muted: '#B8B09A',
        sage: '#9CA764',
        parchment: '#F1E8C7',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter Variable', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '72ch',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201, 162, 39, 0.24), 0 18px 64px rgba(0, 0, 0, 0.35)',
        'gold-hover': '0 0 0 1px rgba(224, 186, 60, 0.55), 0 22px 70px rgba(201, 162, 39, 0.12)',
      },
      backgroundImage: {
        'gold-fade': 'linear-gradient(90deg, transparent, rgba(201, 162, 39, 0.65), transparent)',
      },
      keyframes: {
        'soft-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'soft-pulse': 'soft-pulse 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
