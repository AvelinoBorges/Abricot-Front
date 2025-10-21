/**
 * Index des composants UI de base
 * Exporte todos os componentes reutilizáveis do design system Abricot
 */

// Composants de base
export { Button, IconButton } from './Button';
export type { ButtonProps, IconButtonProps, ButtonVariant, ButtonSize } from './Button';

export { TaskItemCard } from './TaskCard';
export { KanbanColumn } from './KanbanColumn';
export { default as ProjectTaskCard } from './ProjectTaskCard';

export { Input, Textarea, Select } from './Input';
export type { InputProps, TextareaProps, SelectProps } from './Input';

export { Logo, LogoWithText, AbricotIcon } from './Logo';
export type { LogoProps, LogoWithTextProps, AbricotIconProps, LogoVariant, LogoSize } from './Logo';

export { Tag, StatusTag, PriorityTag, TagGroup, Badge } from './Tag';
export type { 
  TagProps, 
  StatusTagProps, 
  PriorityTagProps, 
  TagGroupProps, 
  BadgeProps, 
  TagVariant, 
  TagSize 
} from './Tag';

export { Card, CardHeader, CardContent, CardFooter, ProjectCard, TaskCard } from './Card';
export type { 
  CardProps, 
  CardHeaderProps, 
  CardContentProps, 
  CardFooterProps, 
  ProjectCardProps, 
  TaskCardProps, 
  CardVariant, 
  CardPadding 
} from './Card';

export { default as Modal } from './Modal';
export { default as ConfirmModal } from './ConfirmModal';
export { default as CreateProjectModal } from './CreateProjectModal';
export { default as EditProjectModal } from './EditProjectModal';
export { default as CreateTaskModal } from './CreateTaskModal';
export { default as EditTaskModal } from './EditTaskModal';
export { default as AITaskModal } from './AITaskModal';