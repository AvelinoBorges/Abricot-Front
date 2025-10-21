/**
 * Composant Tag/Badge réutilisable basé sur le design system Figma
 * Utilisé pour afficher les statuts, catégories et labels
 */

import React from 'react';
import { themeUtils } from '@/lib/theme';

// Types pour le composant Tag
export type TagVariant = 'primary' | 'neutral' | 'success' | 'warning' | 'error' | 'info';
export type TagSize = 'sm' | 'md' | 'lg';

export interface TagProps {
  variant?: TagVariant;
  size?: TagSize;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  onRemove?: () => void;
  removable?: boolean;
}

/**
 * Classes CSS pour les variantes de tags
 */
const tagVariants = {
  primary: 'bg-brand-light-orange text-brand-dark-orange',
  neutral: 'bg-neutral-200 text-neutral-600',
  success: 'bg-system-success-green-light text-system-success-green',
  warning: 'bg-system-warning-orange-light text-system-warning-orange',
  error: 'bg-system-error-red-light text-system-error-red',
  info: 'bg-system-info-blue-light text-system-info-blue',
} as const;

const tagSizes = {
  sm: 'px-2 py-1 text-2xs',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-2 text-s',
} as const;

/**
 * Composant Tag principal
 */
export const Tag: React.FC<TagProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className,
  icon,
  onRemove,
  removable = false,
}) => {
  const baseClasses = 'inline-flex items-center gap-1 font-medium rounded-xl transition-all duration-200';
  const variantClasses = tagVariants[variant];
  const sizeClasses = tagSizes[size];
  
  const combinedClasses = themeUtils.cn(
    baseClasses,
    variantClasses,
    sizeClasses,
    className
  );

  return (
    <span className={combinedClasses}>
      {icon && (
        <span className="flex-shrink-0">
          {icon}
        </span>
      )}
      
      <span>{children}</span>
      
      {(removable || onRemove) && (
        <button
          type="button"
          onClick={onRemove}
          className="flex-shrink-0 ml-1 hover:bg-black hover:bg-opacity-10 rounded-full p-0.5 transition-colors duration-200"
          aria-label="Supprimer"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </span>
  );
};

/**
 * Composant StatusTag spécialement conçu pour les statuts de tâches
 */
export interface StatusTagProps {
  status: 'A_FAIRE' | 'EN_COURS' | 'TERMINE' | 'EN_ATTENTE';
  className?: string;
}

export const StatusTag: React.FC<StatusTagProps> = ({ status, className }) => {
  const statusConfig = {
    A_FAIRE: {
      label: 'À faire',
      variant: 'error' as const,
    },
    EN_COURS: {
      label: 'En cours',
      variant: 'warning' as const,
    },
    TERMINE: {
      label: 'Terminé',
      variant: 'success' as const,
    },
    EN_ATTENTE: {
      label: 'En attente',
      variant: 'neutral' as const,
    },
  };

  const config = statusConfig[status];

  return (
    <Tag variant={config.variant} className={className}>
      {config.label}
    </Tag>
  );
};

/**
 * Composant PriorityTag pour afficher la priorité des tâches
 */
export interface PriorityTagProps {
  priority: 'BASSE' | 'MOYENNE' | 'HAUTE' | 'URGENTE';
  className?: string;
}

export const PriorityTag: React.FC<PriorityTagProps> = ({ priority, className }) => {
  const priorityConfig = {
    BASSE: {
      label: 'Basse',
      variant: 'neutral' as const,
      icon: '●',
    },
    MOYENNE: {
      label: 'Moyenne',
      variant: 'info' as const,
      icon: '●',
    },
    HAUTE: {
      label: 'Haute',
      variant: 'warning' as const,
      icon: '●',
    },
    URGENTE: {
      label: 'Urgente',
      variant: 'error' as const,
      icon: '●',
    },
  };

  const config = priorityConfig[priority];

  return (
    <Tag 
      variant={config.variant} 
      className={className}
      icon={<span className="text-current">{config.icon}</span>}
    >
      {config.label}
    </Tag>
  );
};

/**
 * Composant TagGroup pour afficher une collection de tags
 */
export interface TagGroupProps {
  tags: Array<{
    id: string;
    label: string;
    variant?: TagVariant;
    removable?: boolean;
    onRemove?: (id: string) => void;
  }>;
  className?: string;
  size?: TagSize;
  wrap?: boolean;
}

export const TagGroup: React.FC<TagGroupProps> = ({
  tags,
  className,
  size = 'md',
  wrap = true,
}) => {
  const containerClasses = themeUtils.cn(
    'flex items-center gap-2',
    wrap ? 'flex-wrap' : 'overflow-x-auto',
    className
  );

  return (
    <div className={containerClasses}>
      {tags.map((tag) => (
        <Tag
          key={tag.id}
          variant={tag.variant}
          size={size}
          removable={tag.removable}
          onRemove={tag.onRemove ? () => tag.onRemove!(tag.id) : undefined}
        >
          {tag.label}
        </Tag>
      ))}
    </div>
  );
};

/**
 * Composant Badge pour les compteurs et notifications
 */
export interface BadgeProps {
  count?: number;
  max?: number;
  variant?: TagVariant;
  size?: 'sm' | 'md';
  className?: string;
  children?: React.ReactNode;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  count,
  max = 99,
  variant = 'error',
  size = 'sm',
  className,
  children,
  dot = false,
}) => {
  if (dot) {
    return (
      <span className={themeUtils.cn(
        'inline-block w-2 h-2 rounded-full',
        tagVariants[variant].split(' ')[0], // Prend seulement la couleur de background
        className
      )} />
    );
  }

  const displayCount = count !== undefined 
    ? count > max ? `${max}+` : count.toString()
    : children;

  const sizeClasses = size === 'sm' ? 'px-1.5 py-0.5 text-2xs min-w-[16px] h-4' : 'px-2 py-1 text-xs min-w-[20px] h-5';

  return (
    <span className={themeUtils.cn(
      'inline-flex items-center justify-center font-medium rounded-full',
      tagVariants[variant],
      sizeClasses,
      className
    )}>
      {displayCount}
    </span>
  );
};

export default Tag;
