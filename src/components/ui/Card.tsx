/**
 * Composant Card réutilisable basé sur le design system Figma
 * Utilisé pour afficher du contenu structuré avec différentes variantes
 */

import React from 'react';
import { themeUtils } from '@/lib/theme';

// Types pour le composant Card
export type CardVariant = 'default' | 'outlined' | 'elevated' | 'flat';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps {
  variant?: CardVariant;
  padding?: CardPadding;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  hoverable?: boolean;
}

/**
 * Classes CSS pour les variantes de cards
 */
const cardVariants = {
  default: 'bg-neutral-white border border-neutral-200 shadow-card',
  outlined: 'bg-neutral-white border border-neutral-200',
  elevated: 'bg-neutral-white shadow-lg',
  flat: 'bg-neutral-white',
} as const;

const cardPadding = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
} as const;

/**
 * Composant Card principal
 */
export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  className,
  children,
  onClick,
  hoverable = false,
}) => {
  const baseClasses = 'rounded-md transition-all duration-200';
  const variantClasses = cardVariants[variant];
  const paddingClasses = cardPadding[padding];
  const hoverClasses = (hoverable || onClick) ? 'hover:shadow-lg hover:border-neutral-400 cursor-pointer' : '';
  
  const combinedClasses = themeUtils.cn(
    baseClasses,
    variantClasses,
    paddingClasses,
    hoverClasses,
    className
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={themeUtils.cn(combinedClasses, 'text-left w-full')}
      >
        {children}
      </button>
    );
  }

  return (
    <div className={combinedClasses}>
      {children}
    </div>
  );
};

/**
 * Composant CardHeader pour l'en-tête d'une carte
 */
export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  action,
  className,
}) => {
  return (
    <div className={themeUtils.cn('flex items-start justify-between mb-4', className)}>
      <div className="flex-1 min-w-0">
        <h3 className="text-h5 font-semibold text-neutral-950 truncate">
          {title}
        </h3>
        {subtitle && (
          <p className="text-s text-neutral-600 mt-1 truncate">
            {subtitle}
          </p>
        )}
      </div>
      {action && (
        <div className="ml-4 flex-shrink-0">
          {action}
        </div>
      )}
    </div>
  );
};

/**
 * Composant CardContent pour le contenu principal
 */
export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className,
}) => {
  return (
    <div className={themeUtils.cn('text-neutral-800', className)}>
      {children}
    </div>
  );
};

/**
 * Composant CardFooter pour les actions en bas de carte
 */
export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right' | 'between';
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className,
  align = 'left',
}) => {
  const alignClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    between: 'justify-between',
  };

  return (
    <div className={themeUtils.cn(
      'flex items-center mt-4 pt-4 border-t border-neutral-200',
      alignClasses[align],
      className
    )}>
      {children}
    </div>
  );
};

/**
 * Composant ProjectCard spécialement conçu pour les projets
 */
export interface ProjectCardProps {
  title: string;
  description?: string;
  status: 'ACTIF' | 'TERMINE' | 'EN_PAUSE';
  tasksCount?: number;
  progress?: number;
  dueDate?: string;
  className?: string;
  onClick?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  status,
  tasksCount = 0,
  progress = 0,
  dueDate,
  className,
  onClick,
}) => {
  const statusConfig = {
    ACTIF: { label: 'Actif', color: 'text-system-success-green' },
    TERMINE: { label: 'Terminé', color: 'text-neutral-600' },
    EN_PAUSE: { label: 'En pause', color: 'text-system-warning-orange' },
  };

  const statusInfo = statusConfig[status];

  return (
    <Card
      variant="default"
      hoverable
      onClick={onClick}
      className={className}
    >
      <CardHeader
        title={title}
        subtitle={description}
        action={
          <span className={themeUtils.cn('text-xs font-medium', statusInfo.color)}>
            {statusInfo.label}
          </span>
        }
      />
      
      <CardContent>
        <div className="space-y-3">
          {/* Barre de progression */}
          <div>
            <div className="flex justify-between text-xs text-neutral-600 mb-1">
              <span>Progression</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div
                className="bg-brand-main-orange h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          
          {/* Statistiques */}
          <div className="flex items-center justify-between text-s text-neutral-600">
            <span>{tasksCount} tâche{tasksCount !== 1 ? 's' : ''}</span>
            {dueDate && (
              <span>Échéance: {dueDate}</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

/**
 * Composant TaskCard spécialement conçu pour les tâches
 */
export interface TaskCardProps {
  title: string;
  description?: string;
  status: 'A_FAIRE' | 'EN_COURS' | 'TERMINE' | 'EN_ATTENTE';
  priority: 'BASSE' | 'MOYENNE' | 'HAUTE' | 'URGENTE';
  assignee?: string;
  dueDate?: string;
  tags?: string[];
  className?: string;
  onClick?: () => void;
  onStatusChange?: (newStatus: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  title,
  description,
  status,
  priority,
  assignee,
  dueDate,
  tags = [],
  className,
  onClick,
  onStatusChange,
}) => {
  return (
    <Card
      variant="default"
      hoverable
      onClick={onClick}
      className={className}
    >
      <CardHeader
        title={title}
        subtitle={description}
      />
      
      <CardContent>
        <div className="space-y-3">
          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 text-xs font-medium bg-neutral-200 text-neutral-600 rounded-xl"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          
          {/* Métadonnées */}
          <div className="flex items-center justify-between text-s text-neutral-600">
            {assignee && <span>Assigné à: {assignee}</span>}
            {dueDate && <span>Échéance: {dueDate}</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Card;
