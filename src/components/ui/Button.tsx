/**
 * Composant Button réutilisable basé sur le design system Figma
 * Supporte différentes variantes, tailles et états
 */

import React from 'react';
import { themeUtils } from '@/lib/theme';

// Types pour le composant Button
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Classes CSS pour les variantes de boutons
 */
const buttonVariants = {
  primary: 'bg-brand-dark-orange hover:bg-brand-main-orange text-neutral-white shadow-button',
  secondary: 'bg-neutral-white border border-brand-dark-orange text-brand-dark-orange hover:bg-brand-light-orange',
  ghost: 'bg-transparent hover:bg-brand-light-orange text-brand-dark-orange',
  danger: 'bg-system-error-red hover:bg-red-600 text-neutral-white',
} as const;

const buttonSizes = {
  sm: 'px-3 py-2 text-s',
  md: 'px-4 py-3 text-m',
  lg: 'px-6 py-4 text-l',
} as const;

/**
 * Composant Button principal
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      fullWidth = false,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-main-orange focus:ring-opacity-30 focus:ring-offset-2';
    
    const variantClasses = buttonVariants[variant];
    const sizeClasses = buttonSizes[size];
    const widthClasses = fullWidth ? 'w-full' : '';
    const disabledClasses = (disabled || isLoading) ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';
    
    const combinedClasses = themeUtils.cn(
      baseClasses,
      variantClasses,
      sizeClasses,
      widthClasses,
      disabledClasses,
      className
    );

    return (
      <button
        ref={ref}
        className={combinedClasses}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        
        {!isLoading && leftIcon && (
          <span className="flex-shrink-0">{leftIcon}</span>
        )}
        
        <span>{children}</span>
        
        {!isLoading && rightIcon && (
          <span className="flex-shrink-0">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

/**
 * Composant IconButton pour les boutons avec uniquement une icône
 */
export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'leftIcon' | 'rightIcon'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, variant = 'ghost', size = 'md', className, ...props }, ref) => {
    const sizeMap = {
      sm: 'p-2',
      md: 'p-3',
      lg: 'p-4',
    };

    const baseClasses = 'inline-flex items-center justify-center rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-main-orange focus:ring-opacity-30 focus:ring-offset-2';
    const variantClasses = variant === 'ghost' 
      ? 'bg-neutral-white border border-neutral-200 hover:border-brand-dark-orange text-neutral-600 hover:text-brand-dark-orange'
      : buttonVariants[variant];
    const sizeClasses = sizeMap[size];
    const disabledClasses = props.disabled ? 'opacity-50 cursor-not-allowed' : '';

    const combinedClasses = themeUtils.cn(
      baseClasses,
      variantClasses,
      sizeClasses,
      disabledClasses,
      className
    );

    return (
      <button
        ref={ref}
        className={combinedClasses}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

export default Button;
