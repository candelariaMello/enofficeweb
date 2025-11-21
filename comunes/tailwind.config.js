export default {
  theme: {
    extend: {
      colors: {
        // Tus colores actuales
        primary: {
          DEFAULT: '#1e3a5f',
          600: '#2d5a8c',
          700: '#4a90e2',
        },
        accent: { 
          DEFAULT: '#4a90e2', 
          light: '#7ab5f5', 
          dark: '#2a5f9e' 
        },
        background: '#f0f4f8',
        success: '#48bb78',
        danger: '#f56565',
        neutral: {
          light: '#f8fafc',
          DEFAULT: '#f3f4f6',
          dark: '#4b5563'
        },

        // NECESARIOS para que tus componentes funcionen
        white: '#ffffffff',
        black: '#000000',

        // Para hover "text-red-400"
        red: {
          400: '#f87171',
        },
      },

      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
      },

      borderRadius: {
        xl: '12px',
        '2xl': '16px',
      },

      boxShadow: {
        soft: '0 4px 12px rgba(0,0,0,0.06)',
        medium: '0 8px 24px rgba(0,0,0,0.12)',
        hard: '0 20px 60px rgba(0,0,0,0.3)',
      },
    }
  },
  plugins: [],
}
