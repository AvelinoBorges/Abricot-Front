// Types pour l'authentification
export interface User {
  id: string;
  email: string;
  nom: string;
  prenom?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  nom: string;
  prenom?: string;
}

// Types pour les projets
export interface Project {
  id: string;
  nom: string;
  description: string;
  proprietaireId: string;
  contributeurs: User[];
  taches: Task[];
  createdAt: string;
  updatedAt: string;
  progression: number; // Pourcentage de completion
}

export interface CreateProjectData {
  nom: string;
  description: string;
  contributeursIds?: string[];
}

// Types pour les tâches
export type TaskStatus = 'A_FAIRE' | 'EN_COURS' | 'TERMINEE';

export interface Task {
  id: string;
  titre: string;
  description: string;
  statut: TaskStatus;
  echeance?: string;
  projetId: string;
  assignes: User[];
  commentaires: Comment[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface CreateTaskData {
  titre: string;
  description: string;
  echeance?: string;
  projetId: string;
  assignesIds?: string[];
}

export interface UpdateTaskData {
  titre?: string;
  description?: string;
  statut?: TaskStatus;
  echeance?: string;
  assignesIds?: string[];
}

// Types pour les commentaires
export interface Comment {
  id: string;
  contenu: string;
  tacheId: string;
  auteurId: string;
  auteur: User;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentData {
  contenu: string;
  tacheId: string;
}

// Types pour la génération IA
export interface AIGenerationRequest {
  prompt: string;
  projetId: string;
}

export interface AIGeneratedTask {
  titre: string;
  description: string;
  priorite?: 'BASSE' | 'MOYENNE' | 'HAUTE';
  estimeeJours?: number;
}

export interface AIGenerationResponse {
  taches: AIGeneratedTask[];
  prompt: string;
}

// Types pour les vues
export type DashboardView = 'LISTE' | 'KANBAN' | 'PROJETS';

// Types pour les API responses
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  details?: any;
}

// Types pour les formulaires
export interface FormErrors {
  [key: string]: string | undefined;
}

// Types pour les filtres
export interface TaskFilters {
  statut?: TaskStatus;
  assigneId?: string;
  projetId?: string;
  echeanceApres?: string;
  echeanceAvant?: string;
}

export interface ProjectFilters {
  proprietaireId?: string;
  contributeurId?: string;
  recherche?: string;
}