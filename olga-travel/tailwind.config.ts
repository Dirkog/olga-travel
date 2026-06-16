import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/admin/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // Цветовая палитра "Тропическая элегантность"
      colors: {
        // Primary — глубокий океан
        primary: {
          50: '#E8F4F7',
          100: '#C5E4EB',
          200: '#8AC9D7',
          300: '#4FAEC3',
          400: '#2A9D8F', // Success / бирюзовый
          500: '#1A7A6E',
          600: '#0B5D54',
          700: '#0B4C44',
          800: '#0B3D4C', // Primary main
          900: '#062A36',
          950: '#031A22',
        },
        // Secondary — золотой закат
        secondary: {
          50: '#FEF7ED',
          100: '#FDEDD3',
          200: '#FBD9A5',
          300: '#F8C06D',
          400: '#F4A261', // Secondary main
          500: '#E88A3A',
          600: '#D4722A',
          700: '#B05A20',
          800: '#8C4820',
          900: '#723C1D',
          950: '#3D1D0D',
        },
        // Accent — коралловый
        accent: {
          50: '#FEF2F0',
          100: '#FEE2DE',
          200: '#FCC8C0',
          300: '#F9A398',
          400: '#F48574',
          500: '#E76F51', // Accent main
          600: '#D4553A',
          700: '#B2422C',
          800: '#933927',
          900: '#7A3325',
          950: '#421810',
        },
        // Background — тёплый белый
        background: {
          DEFAULT: '#FAF8F5',
          warm: '#FAF8F5',
          cool: '#F5F7FA',
          dark: '#1A1A2E',
        },
        // Text — мягкий чёрный
        text: {
          DEFAULT: '#2A2A2A',
          muted: '#6B6B6B',
          light: '#9A9A9A',
          inverse: '#FFFFFF',
        },
        // Semantic
        success: '#2A9D8F',
        warning: '#F4A261',
        error: '#E76F51',
        info: '#0B3D4C',
      },

      // Типографика
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        accent: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 7vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'h1': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h2': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        'h3': ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'h4': ['clamp(1.125rem, 1.5vw, 1.375rem)', { lineHeight: '1.35', letterSpacing: '-0.005em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        'overline': ['0.6875rem', { lineHeight: '1.5', letterSpacing: '0.1em', textTransform: 'uppercase' }],
      },

      // Отступы и размеры
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '128': '32rem',
        '144': '36rem',
      },

      // Контейнер
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
          xl: '3rem',
          '2xl': '4rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1440px',
          '3xl': '1920px',
        },
      },

      // Анимации
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.5s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.6s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.4s ease-out forwards',
        'zoom-in': 'zoomIn 0.5s ease-out forwards',
        'rotate-in': 'rotateIn 0.6s ease-out forwards',
        'bounce-in': 'bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
        'flip-in': 'flipIn 0.6s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'text-reveal': 'textReveal 0.8s ease-out forwards',
        'text-reveal-word': 'textRevealWord 0.6s ease-out forwards',
        'count-up': 'countUp 1s ease-out forwards',
        'ripple': 'ripple 0.6s linear',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'scroll-indicator': 'scrollIndicator 2s ease-in-out infinite',
        'preloader-fade': 'preloaderFade 0.5s ease-out forwards',
        'draw-line': 'drawLine 1.5s ease-out forwards',
        'morph': 'morph 8s ease-in-out infinite',
        'particles-float': 'particlesFloat 10s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeInUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeInDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeInLeft: { '0%': { opacity: '0', transform: 'translateX(-30px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        fadeInRight: { '0%': { opacity: '0', transform: 'translateX(30px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.9)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        slideUp: { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'translateY(0)' } },
        slideDown: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(0)' } },
        zoomIn: { '0%': { opacity: '0', transform: 'scale(0.5)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        rotateIn: { '0%': { opacity: '0', transform: 'rotate(-10deg) scale(0.9)' }, '100%': { opacity: '1', transform: 'rotate(0) scale(1)' } },
        bounceIn: { '0%': { opacity: '0', transform: 'scale(0.3)' }, '50%': { transform: 'scale(1.05)' }, '70%': { transform: 'scale(0.9)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        flipIn: { '0%': { opacity: '0', transform: 'perspective(400px) rotateX(90deg)' }, '100%': { opacity: '1', transform: 'perspective(400px) rotateX(0)' } },
        pulseSoft: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.7' } },
        pulseGlow: { '0%, 100%': { boxShadow: '0 0 5px rgba(244, 162, 97, 0.3)' }, '50%': { boxShadow: '0 0 20px rgba(244, 162, 97, 0.6)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        floatSlow: { '0%, 100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-15px) rotate(1deg)' } },
        gradientShift: { '0%, 100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        textReveal: { '0%': { clipPath: 'inset(0 100% 0 0)' }, '100%': { clipPath: 'inset(0 0 0 0)' } },
        textRevealWord: { '0%': { opacity: '0', transform: 'translateY(100%)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        countUp: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        ripple: { '0%': { transform: 'scale(0)', opacity: '0.5' }, '100%': { transform: 'scale(4)', opacity: '0' } },
        wiggle: { '0%, 100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        heartbeat: { '0%, 100%': { transform: 'scale(1)' }, '14%': { transform: 'scale(1.1)' }, '28%': { transform: 'scale(1)' }, '42%': { transform: 'scale(1.1)' } },
        scrollIndicator: { '0%': { opacity: '1', transform: 'translateY(0)' }, '100%': { opacity: '0', transform: 'translateY(12px)' } },
        preloaderFade: { '0%': { opacity: '1' }, '100%': { opacity: '0', visibility: 'hidden' } },
        drawLine: { '0%': { strokeDashoffset: '1000' }, '100%': { strokeDashoffset: '0' } },
        morph: { '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }, '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' } },
        particlesFloat: { '0%, 100%': { transform: 'translateY(0) translateX(0)' }, '25%': { transform: 'translateY(-20px) translateX(10px)' }, '50%': { transform: 'translateY(-10px) translateX(-10px)' }, '75%': { transform: 'translateY(-30px) translateX(5px)' } },
      },

      // Transition timing
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
        '1500': '1500ms',
        '2000': '2000ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'elastic': 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
        'swift': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },

      // Border radius
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      // Box shadow
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 50px -15px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(244, 162, 97, 0.3)',
        'glow-lg': '0 0 40px rgba(244, 162, 97, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(244, 162, 97, 0.1)',
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px -8px rgba(0,0,0,0.15), 0 4px 12px -4px rgba(0,0,0,0.08)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'float': '0 20px 60px -15px rgba(11, 61, 76, 0.2)',
      },

      // Backdrop blur
      backdropBlur: {
        xs: '2px',
      },

      // Z-index
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
        'modal': '1000',
        'preloader': '9999',
        'cursor': '9998',
      },

      // Aspect ratio
      aspectRatio: {
        '4/3': '4 / 3',
        '3/2': '3 / 2',
        '2/3': '2 / 3',
        'golden': '1.618 / 1',
      },

      // Grid
      gridTemplateColumns: {
        'auto-fill': 'repeat(auto-fill, minmax(300px, 1fr))',
        'auto-fit': 'repeat(auto-fit, minmax(300px, 1fr))',
        'masonry': 'masonry',
      },

      // Background
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-ocean': 'linear-gradient(135deg, #0B3D4C 0%, #2A9D8F 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #F4A261 0%, #E76F51 100%)',
        'gradient-tropic': 'linear-gradient(135deg, #2A9D8F 0%, #0B3D4C 100%)',
        'gradient-warm': 'linear-gradient(135deg, #FAF8F5 0%, #F5E6D3 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1A1A2E 0%, #0B3D4C 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'shimmer': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },

      // Scale for hover effects
      scale: {
        '102': '1.02',
        '103': '1.03',
        '108': '1.08',
        '115': '1.15',
        '120': '1.20',
      },

      // Rotate
      rotate: {
        '15': '15deg',
        '-15': '-15deg',
      },

      // Translate
      translate: {
        '1/8': '12.5%',
        '3/8': '37.5%',
      },

      // Max width
      maxWidth: {
        '8xl': '90rem',
        '9xl': '100rem',
        'prose': '65ch',
      },

      // Letter spacing
      letterSpacing: {
        'tighter': '-0.05em',
        'tight': '-0.025em',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
        'ultra': '0.2em',
      },

      // Line height
      lineHeight: {
        'tight': '1.1',
        'snug': '1.3',
        'relaxed': '1.75',
        'loose': '2',
      },

      // Opacity
      opacity: {
        '15': '0.15',
        '35': '0.35',
        '65': '0.65',
        '85': '0.85',
      },

      // Cursor
      cursor: {
        'grab': 'grab',
        'grabbing': 'grabbing',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
  ],
};

export default config;