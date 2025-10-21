/**
 * Composant Input réutilisable basé sur le design system Figma
 * Supporte différents types, états d'erreur et labels
 */

import React from 'react';
import { themeUtils } from '@/lib/theme';

// Types pour le composant Input
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Composant Input principal
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helper,
      leftIcon,
      rightIcon,
      fullWidth = true,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    
    const baseClasses = 'w-full px-4 py-3 bg-neutral-white border text-neutral-950 placeholder:text-neutral-600 rounded-xs transition-all duration-200 focus:outline-none focus:ring-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-100';
    
    const stateClasses = error
      ? 'border-system-error-red focus:border-system-error-red focus:ring-system-error-red'
      : 'border-neutral-200 focus:border-brand-main-orange focus:ring-brand-main-orange';
    
    const widthClasses = fullWidth ? 'w-full' : '';
    const iconPaddingLeft = leftIcon ? 'pl-12' : '';
    const iconPaddingRight = rightIcon ? 'pr-12' : '';
    
    const combinedClasses = themeUtils.cn(
      baseClasses,
      stateClasses,
      widthClasses,
      iconPaddingLeft,
      iconPaddingRight,
      className
    );

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-s font-medium text-neutral-800 mb-2"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <span className="text-neutral-600">{leftIcon}</span>
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={combinedClasses}
            {...props}
          />
          
          {rightIcon && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
              <span className="text-neutral-600">{rightIcon}</span>
            </div>
          )}
        </div>
        
        {error && (
          <p className="text-s text-system-error-red mt-1">{error}</p>
        )}
        
        {helper && !error && (
          <p className="text-xs text-neutral-600 mt-1">{helper}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Composant Textarea pour les textes longs
 */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
  fullWidth?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helper,
      fullWidth = true,
      resize = 'vertical',
      className,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    
    const baseClasses = 'w-full px-4 py-3 bg-neutral-white border text-neutral-950 placeholder:text-neutral-600 rounded-xs transition-all duration-200 focus:outline-none focus:ring-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-100';
    
    const stateClasses = error
      ? 'border-system-error-red focus:border-system-error-red focus:ring-system-error-red'
      : 'border-neutral-200 focus:border-brand-main-orange focus:ring-brand-main-orange';
    
    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };
    
    const combinedClasses = themeUtils.cn(
      baseClasses,
      stateClasses,
      resizeClasses[resize],
      className
    );

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label 
            htmlFor={textareaId}
            className="block text-s font-medium text-neutral-800 mb-2"
          >
            {label}
          </label>
        )}
        
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={combinedClasses}
          {...props}
        />
        
        {error && (
          <p className="text-s text-system-error-red mt-1">{error}</p>
        )}
        
        {helper && !error && (
          <p className="text-xs text-neutral-600 mt-1">{helper}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

/**
 * Composant Select pour les listes déroulantes
 */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helper?: string;
  fullWidth?: boolean;
  placeholder?: string;
  options: { value: string; label: string; disabled?: boolean }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helper,
      fullWidth = true,
      placeholder,
      options,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    
    const baseClasses = 'w-full px-4 py-3 bg-neutral-white border text-neutral-950 rounded-xs transition-all duration-200 focus:outline-none focus:ring-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-100 appearance-none bg-no-repeat bg-right pr-12';
    
    const stateClasses = error
      ? 'border-system-error-red focus:border-system-error-red focus:ring-system-error-red'
      : 'border-neutral-200 focus:border-brand-main-orange focus:ring-brand-main-orange';
    
    const combinedClasses = themeUtils.cn(
      baseClasses,
      stateClasses,
      className
    );

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label 
            htmlFor={selectId}
            className="block text-s font-medium text-neutral-800 mb-2"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={combinedClasses}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          
          {/* Icône de dropdown */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
            <svg
              className="h-4 w-4 text-neutral-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
        
        {error && (
          <p className="text-s text-system-error-red mt-1">{error}</p>
        )}
        
        {helper && !error && (
          <p className="text-xs text-neutral-600 mt-1">{helper}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Input;
