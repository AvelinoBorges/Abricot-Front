// Design tokens basés sur les maquettes Figma d'Abricot

// ========== COULEURS ==========

export const COLORS = {
  // Brand colors - Couleurs principales de la marque
  brand: {
    darkOrange: '#D3590B',
    mainOrange: '#FF8B42', 
    lightOrange: '#FFE8D9',
  },
  
  // Neutral colors - Palette de gris
  neutral: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    400: '#9CA3AF',
    600: '#6B7280',
    800: '#1F1F1F',
    950: '#0F0F0F',
    white: '#FFFFFF',
  },
  
  // System colors - Couleurs sémantiques pour les statuts
  system: {
    error: {
      red: '#EF4444',
      redLight: '#FFE0E0',
    },
    warning: {
      orange: '#E08D00',
      orangeLight: '#FFF0D7',
    },
    success: {
      green: '#27AE60',
      greenLight: '#F1FFF7',
    },
    info: {
      blue: '#3B82F6',
      blueLight: '#E0ECFF',
    },
  },
} as const;

// ========== TYPOGRAPHIE ==========

export const TYPOGRAPHY = {
  // Familles de polices
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    heading: ['Manrope', 'system-ui', 'sans-serif'],
  },
  
  // Échelle typographique basée sur Figma
  fontSize: {
    '2xs': '10px',
    'xs': '12px', 
    's': '14px',
    'm': '16px',
    'l': '18px',
    'h5': '18px',
    'h4': '24px',
    'h1': '40px',
  },
  
  // Line heights
  lineHeight: {
    tight: '1.21',
    heading: '1.366',
  },
  
  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

// ========== ESPACEMENTS ==========

export const SPACING = {
  // Espacements en rem basés sur le design Figma
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '0.75rem',   // 12px
  lg: '1rem',      // 16px
  xl: '1.5rem',    // 24px
  '2xl': '2rem',   // 32px
  '3xl': '2.5rem', // 40px
  '4xl': '3rem',   // 48px
  '5xl': '4rem',   // 64px
} as const;

// ========== BORDER RADIUS ==========

export const BORDER_RADIUS = {
  xs: '4px',
  sm: '8px',
  md: '10px',
  lg: '40px',
  xl: '50px',
  full: '9999px',
} as const;

// ========== OMBRES ==========

export const SHADOWS = {
  menu: '0px 4px 12px 1px rgba(0, 0, 0, 0.02)',
  button: '0px 4px 12px 1px rgba(0, 0, 0, 0.02)',
  card: '0px 1px 3px 0px rgba(0, 0, 0, 0.1), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)',
  focus: '0 0 0 2px rgba(255, 139, 66, 0.3)',
} as const;

// ========== TRANSITIONS ==========

export const TRANSITIONS = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
  },
  easing: {
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// ========== BREAKPOINTS ==========

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px', 
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// ========== Z-INDEX ==========

export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
  toast: 1070,
} as const;

// ========== STATUTS DE TÂCHES ==========

export const TASK_STATUS = {
  A_FAIRE: {
    value: 'A_FAIRE',
    label: 'À faire',
    color: COLORS.system.error.red,
    bgColor: COLORS.system.error.redLight,
  },
  EN_COURS: {
    value: 'EN_COURS', 
    label: 'En cours',
    color: COLORS.system.warning.orange,
    bgColor: COLORS.system.warning.orangeLight,
  },
  TERMINEE: {
    value: 'TERMINEE',
    label: 'Terminée',
    color: COLORS.system.success.green,
    bgColor: COLORS.system.success.greenLight,
  },
} as const;

// ========== COMPOSANTS ==========

export const COMPONENT_VARIANTS = {
  // Variants pour les boutons
  button: {
    primary: {
      bg: COLORS.brand.darkOrange,
      hover: COLORS.brand.mainOrange,
      text: COLORS.neutral.white,
    },
    secondary: {
      bg: COLORS.neutral.white,
      border: COLORS.brand.darkOrange,
      text: COLORS.brand.darkOrange,
      hover: COLORS.brand.lightOrange,
    },
    ghost: {
      bg: 'transparent',
      text: COLORS.brand.darkOrange,
      hover: COLORS.brand.lightOrange,
    },
  },
  
  // Variants pour les inputs
  input: {
    default: {
      border: COLORS.neutral[200],
      focus: COLORS.brand.mainOrange,
      text: COLORS.neutral[950],
      placeholder: COLORS.neutral[600],
    },
    error: {
      border: COLORS.system.error.red,
      focus: COLORS.system.error.red,
      text: COLORS.system.error.red,
    },
  },
  
  // Variants pour les tags
  tag: {
    primary: {
      bg: COLORS.brand.lightOrange,
      text: COLORS.brand.darkOrange,
    },
    neutral: {
      bg: COLORS.neutral[200],
      text: COLORS.neutral[600],
    },
    success: {
      bg: COLORS.system.success.greenLight,
      text: COLORS.system.success.green,
    },
    warning: {
      bg: COLORS.system.warning.orangeLight,
      text: COLORS.system.warning.orange,
    },
    error: {
      bg: COLORS.system.error.redLight,
      text: COLORS.system.error.red,
    },
  },
} as const;

// ========== ANIMATIONS ==========

export const ANIMATIONS = {
  fadeIn: {
    from: { opacity: 0, transform: 'translateY(10px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
  slideUp: {
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
  slideDown: {
    from: { opacity: 0, transform: 'translateY(-20px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
} as const;