/**
 * Thème et helpers pour la gestion des couleurs et styles
 * Basé sur le design system Figma d'Abricot
 */

import { COLORS, TYPOGRAPHY, TASK_STATUS, COMPONENT_VARIANTS } from './design-tokens';

// Types pour le thème
export type ThemeMode = 'light' | 'dark';
export type TaskStatus = keyof typeof TASK_STATUS;
export type ComponentVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ComponentSize = 'sm' | 'md' | 'lg';

/**
 * Helpers pour les couleurs de statut des tâches
 */
export const getTaskStatusColor = (status: TaskStatus) => {
  const statusConfig = TASK_STATUS[status];
  return {
    bg: statusConfig.bgColor,
    text: statusConfig.color,
    label: statusConfig.label,
  };
};

/**
 * Helpers pour les variantes de composants
 */
export const getComponentVariant = (variant: ComponentVariant, type: 'button' | 'input' | 'tag') => {
  const variants = COMPONENT_VARIANTS[type];
  
  if (type === 'button') {
    const buttonVariants = variants as typeof COMPONENT_VARIANTS.button;
    return buttonVariants[variant as keyof typeof buttonVariants] || buttonVariants.primary;
  }
  
  if (type === 'input') {
    const inputVariants = variants as typeof COMPONENT_VARIANTS.input;
    return inputVariants.default; // Input n'a que default et error
  }
  
  if (type === 'tag') {
    const tagVariants = variants as typeof COMPONENT_VARIANTS.tag;
    return tagVariants[variant as keyof typeof tagVariants] || tagVariants.primary;
  }
  
  return variants;
};

/**
 * Helpers pour les couleurs système
 */
export const getSystemColor = (type: 'error' | 'warning' | 'success' | 'info') => {
  const colorMap = {
    error: {
      main: COLORS.system.error.red,
      light: COLORS.system.error.redLight,
    },
    warning: {
      main: COLORS.system.warning.orange,
      light: COLORS.system.warning.orangeLight,
    },
    success: {
      main: COLORS.system.success.green,
      light: COLORS.system.success.greenLight,
    },
    info: {
      main: COLORS.system.info.blue,
      light: COLORS.system.info.blueLight,
    },
  };

  return colorMap[type];
};

/**
 * Fonction pour générer les classes CSS dynamiquement
 */
export const generateDynamicClasses = (
  variant: ComponentVariant,
  size: ComponentSize,
  disabled: boolean = false
) => {
  const sizeClasses = {
    sm: 'px-3 py-2 text-s',
    md: 'px-4 py-3 text-m',
    lg: 'px-6 py-4 text-l',
  };

  const variantClasses = {
    primary: 'bg-brand-dark-orange hover:bg-brand-main-orange text-neutral-white',
    secondary: 'bg-neutral-white border border-brand-dark-orange text-brand-dark-orange hover:bg-brand-light-orange',
    ghost: 'bg-transparent hover:bg-brand-light-orange text-brand-dark-orange',
    danger: 'bg-system-error-red hover:bg-red-600 text-neutral-white',
  };

  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-main-orange focus:ring-opacity-30 focus:ring-offset-2';

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';

  return `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses}`.trim();
};

/**
 * Helpers pour les styles de typoographie
 */
export const getTypographyClass = (variant: keyof typeof TYPOGRAPHY.fontSize) => {
  const fontSize = TYPOGRAPHY.fontSize[variant];
  const isHeading = variant.startsWith('h');
  const lineHeight = isHeading ? TYPOGRAPHY.lineHeight.heading : TYPOGRAPHY.lineHeight.tight;
  const fontWeight = isHeading ? TYPOGRAPHY.fontWeight.semibold : TYPOGRAPHY.fontWeight.normal;
  const fontFamily = isHeading ? TYPOGRAPHY.fontFamily.heading : TYPOGRAPHY.fontFamily.sans;
  
  return {
    fontFamily: fontFamily.join(', '),
    fontSize,
    fontWeight,
    lineHeight,
  };
};

/**
 * Classes CSS pré-définies pour une utilisation rapide
 */
export const CSS_CLASSES = {
  // Layouts
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  flex: {
    center: 'flex items-center justify-center',
    between: 'flex items-center justify-between',
    start: 'flex items-center justify-start',
    end: 'flex items-center justify-end',
    col: 'flex flex-col',
    colCenter: 'flex flex-col items-center justify-center',
  },

  // Grid
  grid: {
    cols1: 'grid grid-cols-1',
    cols2: 'grid grid-cols-1 md:grid-cols-2',
    cols3: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    cols4: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    gap: 'gap-4 md:gap-6',
  },

  // Cards
  card: {
    base: 'bg-neutral-white border border-neutral-200 rounded-md shadow-card',
    hover: 'hover:shadow-lg hover:border-neutral-400 transition-all duration-200',
    padding: 'p-4 md:p-6',
  },

  // Buttons
  button: {
    base: 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-main-orange focus:ring-opacity-30 focus:ring-offset-2',
    sizes: {
      sm: 'px-3 py-2 text-s',
      md: 'px-4 py-3 text-m',
      lg: 'px-6 py-4 text-l',
    },
  },

  // Forms
  form: {
    group: 'space-y-2',
    label: 'block text-s font-medium text-neutral-800',
    input: 'w-full px-4 py-3 bg-neutral-white border border-neutral-200 text-neutral-950 placeholder:text-neutral-600 rounded-xs transition-all duration-200 focus:outline-none focus:border-brand-main-orange focus:ring-1 focus:ring-brand-main-orange',
    error: 'text-s text-system-error-red mt-1',
    helper: 'text-xs text-neutral-600 mt-1',
  },

  // Navigation
  nav: {
    sidebar: 'bg-neutral-white shadow-menu border-r border-neutral-200',
    item: 'flex items-center gap-4 px-6 py-4 text-brand-dark-orange hover:bg-brand-light-orange rounded-md transition-all duration-200',
    itemActive: 'bg-neutral-950 text-neutral-white hover:bg-neutral-800',
  },

  // Status et Tags
  status: {
    base: 'inline-flex items-center gap-1 px-4 py-1 text-s font-medium rounded-xl',
    colors: {
      primary: 'bg-brand-light-orange text-brand-dark-orange',
      neutral: 'bg-neutral-200 text-neutral-600',
      success: 'bg-system-success-green-light text-system-success-green',
      warning: 'bg-system-warning-orange-light text-system-warning-orange',
      error: 'bg-system-error-red-light text-system-error-red',
    },
  },

  // Animations
  animation: {
    fadeIn: 'animate-fade-in',
    slideUp: 'animate-slide-up',
    slideDown: 'animate-slide-down',
    bounce: 'animate-bounce',
    pulse: 'animate-pulse',
  },

  // Responsive
  responsive: {
    hideOnMobile: 'hidden md:block',
    showOnMobile: 'block md:hidden',
    stackOnMobile: 'flex flex-col md:flex-row',
  },
} as const;

/**
 * Fonctions utilitaires pour la gestion du thème
 */
export const themeUtils = {
  /**
   * Combine plusieurs classes CSS en filtrant les valeurs vides
   */
  cn: (...classes: (string | undefined | null | false)[]): string => {
    return classes.filter(Boolean).join(' ');
  },

  /**
   * Génère une classe CSS conditionnelle
   */
  conditional: (condition: boolean, trueClass: string, falseClass: string = ''): string => {
    return condition ? trueClass : falseClass;
  },

  /**
   * Applique un style de focus accessible
   */
  focusRing: (visible: boolean = true): string => {
    return visible ? 'focus-visible:ring-2 focus-visible:ring-brand-main-orange focus-visible:ring-opacity-50 focus-visible:ring-offset-2' : '';
  },

  /**
   * Génère des classes responsives
   */
  responsive: (mobile: string, tablet?: string, desktop?: string): string => {
    const classes = [mobile];
    if (tablet) classes.push(`md:${tablet}`);
    if (desktop) classes.push(`lg:${desktop}`);
    return classes.join(' ');
  },
};

/**
 * Constantes pour les breakpoints responsive
 */
export const BREAKPOINTS = {
  mobile: '320px',
  tablet: '640px',
  desktop: '1024px',
  wide: '1280px',
} as const;

/**
 * Z-index scale pour la gestion des layers
 */
export const Z_INDEX = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  header: 30,
  overlay: 40,
  modal: 50,
  tooltip: 60,
  notification: 70,
} as const;

export default {
  COLORS,
  TYPOGRAPHY,
  TASK_STATUS,
  COMPONENT_VARIANTS,
  CSS_CLASSES,
  getTaskStatusColor,
  getComponentVariant,
  getSystemColor,
  generateDynamicClasses,
  getTypographyClass,
  themeUtils,
  BREAKPOINTS,
  Z_INDEX,
};