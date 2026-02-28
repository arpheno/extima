/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        courier: ['"Courier New"', 'Courier', 'monospace'],
      },
      colors: {
        basalt: 'var(--color-basalt)',
        'magma-vent': 'var(--color-magma-vent)',
        'magma-crust': 'var(--color-magma-crust)',
        'canarian-pine': 'var(--color-canarian-pine)',
        'puce-oxide': 'var(--color-puce-oxide)',
        'dune-gold': 'var(--color-dune-gold)',
        'dune-shadow': 'var(--color-dune-shadow)',
        'calima-haze': 'var(--color-calima-haze)',
        'atlantic-blue': 'var(--color-atlantic-blue)',
        'neon-pride': 'var(--color-neon-pride)',
        'bio-cyan': 'var(--color-bio-cyan)',
        'mojo-lime': 'var(--color-mojo-lime)',
      },
      animation: {
        'alisios-wind': 'alisiosWind 40s linear infinite',
      },
    },
  },
  plugins: [],
}
