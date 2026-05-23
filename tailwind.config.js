/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Explicitly map base theme colors for easy semantic reuse
        bgSlate: '#0F172A',
        cardSlate: '#1E293B',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite',
        'neon-border': 'neonBorder 4s linear infinite',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 5px rgba(139,92,246,0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 20px rgba(139,92,246,0.8))' },
        },
        neonBorder: {
          '0%, 100%': { borderColor: 'rgba(139, 92, 246, 0.4)' },
          '33%': { borderColor: 'rgba(6, 182, 212, 0.4)' },
          '66%': { borderColor: 'rgba(16, 185, 129, 0.4)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
