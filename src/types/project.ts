/**
 * Types pour la gestion des projets
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  startDate: string;
  endDate?: string;
  dueDate?: string;
  progress: number; // 0-100
  color?: string;
  tags: string[];
  team: ProjectMember[];
  tasks: ProjectTask[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  budget?: number;
  estimatedHours?: number;
  actualHours?: number;
}

export interface ProjectMember {
  userId: string;
  name: string;
  email: string;
  role: ProjectRole;
  avatar?: string;
  joinedAt: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  assignedTo?: string;
  dueDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  createdAt: string;
  updatedAt: string;
}

export type ProjectStatus = 
  | 'PLANNING'
  | 'IN_PROGRESS' 
  | 'ON_HOLD'
  | 'COMPLETED'
  | 'CANCELLED';

export type TaskStatus = 
  | 'TODO'
  | 'IN_PROGRESS'
  | 'IN_REVIEW'
  | 'COMPLETED'
  | 'BLOCKED';

export type Priority = 
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'URGENT';

export type ProjectRole = 
  | 'OWNER'
  | 'ADMIN'
  | 'MEMBER'
  | 'VIEWER';

export type ProjectViewMode = 'grid' | 'list' | 'kanban';

export interface ProjectFilters {
  status?: ProjectStatus[];
  priority?: Priority[];
  tags?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  search?: string;
  assignedTo?: string[];
}

export interface CreateProjectData {
  name: string;
  description: string;
  memberIds?: string[]; // IDs dos colaboradores (se backend aceitar apenas IDs)
  members?: Array<{ userId: string; role?: string }>; // Estrutura completa (alternativa)
}

export interface UpdateProjectData extends Partial<CreateProjectData> {
  id: string;
  progress?: number;
  actualHours?: number;
}

export interface ProjectStats {
  total: number;
  byStatus: Record<ProjectStatus, number>;
  byPriority: Record<Priority, number>;
  overdue: number;
  completedThisMonth: number;
  averageProgress: number;
  totalBudget: number;
  totalEstimatedHours: number;
  totalActualHours: number;
}