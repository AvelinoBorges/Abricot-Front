/**
 * Composant Logo réutilisable utilisant les assets SVG extraits de Figma
 * Supporte différentes tailles et variantes
 */

import React from 'react';
import Image from 'next/image';
import { themeUtils } from '@/lib/theme';

// Types pour le composant Logo
export type LogoVariant = 'full' | 'icon' | 'text';
export type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

export interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
}

/**
 * Configuration des tailles de logo
 */
const logoSizes = {
  sm: { width: 24, height: 24 },
  md: { width: 32, height: 32 },
  lg: { width: 40, height: 40 },
  xl: { width: 48, height: 48 },
} as const;

/**
 * Configuration des chemins des assets Figma
 */
const logoAssets = {
  full: '/assets/abricot-logo-full.svg',
  icon: '/assets/abricot-icon.svg',
  text: '/assets/abricot-text.svg',
} as const;

/**
 * Composant Logo principal
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  className,
  priority = false,
  onClick,
}) => {
  const { width, height } = logoSizes[size];
  const src = logoAssets[variant];
  
  const containerClasses = themeUtils.cn(
    'inline-flex items-center justify-center',
    onClick && 'cursor-pointer transition-opacity duration-200 hover:opacity-80',
    className
  );

  // Alt text basé sur la variante
  const altText = {
    full: 'Logo Abricot - Gestionnaire de tâches IA',
    icon: 'Icône Abricot',
    text: 'Abricot',
  }[variant];

  const logoElement = (
    <Image
      src={src}
      alt={altText}
      width={width}
      height={height}
      priority={priority}
      className="object-contain"
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={containerClasses}
        aria-label={`Cliquer sur ${altText}`}
      >
        {logoElement}
      </button>
    );
  }

  return (
    <div className={containerClasses}>
      {logoElement}
    </div>
  );
};

/**
 * Composant LogoWithText pour afficher le logo avec du texte personnalisé
 */
export interface LogoWithTextProps extends Omit<LogoProps, 'variant'> {
  text?: string;
  textPosition?: 'right' | 'below';
  logoVariant?: Extract<LogoVariant, 'icon' | 'full'>;
}

export const LogoWithText: React.FC<LogoWithTextProps> = ({
  text = 'Abricot',
  textPosition = 'right',
  logoVariant = 'icon',
  size = 'md',
  className,
  onClick,
  ...props
}) => {
  const containerClasses = themeUtils.cn(
    'inline-flex items-center',
    textPosition === 'below' ? 'flex-col space-y-2' : 'space-x-3',
    onClick && 'cursor-pointer transition-opacity duration-200 hover:opacity-80',
    className
  );

  const textClasses = themeUtils.cn(
    'font-heading font-semibold text-brand-dark-orange',
    size === 'sm' ? 'text-s' : size === 'md' ? 'text-m' : size === 'lg' ? 'text-l' : 'text-h5'
  );

  const content = (
    <>
      <Logo
        variant={logoVariant}
        size={size}
        priority={props.priority}
      />
      <span className={textClasses}>{text}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={containerClasses}
        aria-label={`Cliquer sur ${text}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={containerClasses}>
      {content}
    </div>
  );
};

/**
 * Composant d'icône Abricot pour utilisation dans d'autres contextes
 */
export interface AbricotIconProps {
  size?: LogoSize | number;
  className?: string;
  color?: string;
}

export const AbricotIcon: React.FC<AbricotIconProps> = ({
  size = 'md',
  className,
  color = 'currentColor',
}) => {
  const iconSize = typeof size === 'number' ? size : logoSizes[size].width;
  
  return (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 24 24"
      fill={color}
      className={themeUtils.cn('inline-block', className)}
      aria-hidden="true"
    >
      {/* SVG path du logo Abricot - à remplacer par le vrai SVG extrait de Figma */}
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
    </svg>
  );
};

export default Logo;
