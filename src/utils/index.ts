import { type ClassValue, clsx } from 'clsx';

/**
 * Combine des classes CSS avec clsx
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Formate une date en français
 */
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  
  return dateObj.toLocaleDateString('fr-FR', { ...defaultOptions, ...options });
}

/**
 * Formate une date courte (ex: "23 mars")
 */
export function formatDateShort(date: string | Date): string {
  return formatDate(date, { day: 'numeric', month: 'short' });
}

/**
 * Formate une date avec l'heure
 */
export function formatDateTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Vérifie si une date est passée
 */
export function isPastDate(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj < new Date();
}

/**
 * Calcule les jours restants jusqu'à une date
 */
export function getDaysUntil(date: string | Date): number {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  const diffTime = dateObj.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Génère des initiales à partir d'un nom
 */
export function getInitials(nom: string, prenom?: string): string {
  if (prenom) {
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  }
  
  const parts = nom.split(' ');
  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
  }
  
  return nom.substring(0, 2).toUpperCase();
}

/**
 * Valide un email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valide un mot de passe (minimum 8 caractères)
 */
export function isValidPassword(password: string): boolean {
  return password.length >= 8;
}

/**
 * Capitalise la première lettre d'une chaîne
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Tronque un texte à une longueur donnée
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Génère un ID unique simple (non cryptographique)
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * Debounce une fonction
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Calcule le pourcentage de progression d'un projet
 */
export function calculateProgress(tachesTerminees: number, totalTaches: number): number {
  if (totalTaches === 0) return 0;
  return Math.round((tachesTerminees / totalTaches) * 100);
}

/**
 * Convertit un statut de tâche en couleur
 */
export function getStatusColor(statut: string): string {
  switch (statut) {
    case 'A_FAIRE':
      return 'text-system-error-red bg-system-error-red-light';
    case 'EN_COURS':
      return 'text-system-warning-orange bg-system-warning-orange-light';
    case 'TERMINEE':
      return 'text-system-success-green bg-system-success-green-light';
    default:
      return 'text-neutral-600 bg-neutral-200';
  }
}

/**
 * Convertit un statut de tâche en texte français
 */
export function getStatusText(statut: string): string {
  switch (statut) {
    case 'A_FAIRE':
      return 'À faire';
    case 'EN_COURS':
      return 'En cours';
    case 'TERMINEE':
      return 'Terminée';
    default:
      return statut;
  }
}