/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./projects/demo-app/src/**/*.{html,ts}",
    "./projects/ui-lib/src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        portal: {
          green: '#45f884',
          blue: '#7dd3fc',
          purple: '#a855f7',
          pink: '#f72585',
          dark: '#0a0a1a',
          deep: '#12082a',
        },
      },
      fontFamily: {
        display: ['"Bangers"', 'cursive', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        monitor: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        'portal-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'portal-spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        drift: {
          '0%': { transform: 'translateX(-100%) scale(0.05)' },
          '30%': { transform: 'translateX(-20vw) scale(0.3)' },
          '60%': { transform: 'translateX(40vw) scale(0.7)' },
          '100%': { transform: 'translateX(100vw) scale(1.5)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(69,248,132,0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(69,248,132,0.6)' },
        },
        'scan-beam': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'portal-open': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'portal-spin': 'portal-spin 6s linear infinite',
        'portal-spin-reverse': 'portal-spin-reverse 6s linear infinite',
        float: 'float 4s ease-in-out infinite',
        drift: 'drift 12s linear infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scan-beam': 'scan-beam 2s linear infinite',
        'portal-open': 'portal-open 0.3s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
      },
    },
  },
  plugins: [],
}