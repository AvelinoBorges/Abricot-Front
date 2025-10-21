/**
 * Types pour la gestion des tâches
 */

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  projectId?: string;
  assignedTo?: string;
  assignedBy?: string;
  createdBy: string;
  dueDate?: string;
  startDate?: string;
  completedDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  progress: number; // 0-100
  tags: string[];
  attachments: TaskAttachment[];
  comments: TaskComment[];
  subtasks: SubTask[];
  dependencies: string[]; // Array de task IDs
  createdAt: string;
  updatedAt: string;
  isBlocked?: boolean;
  blockedReason?: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  assignedTo?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface TaskComment {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  createdAt: string;
  updatedAt?: string;
  isEdited?: boolean;
}

export type TaskStatus = 
  | 'TODO'
  | 'IN_PROGRESS'
  | 'IN_REVIEW'
  | 'COMPLETED'
  | 'BLOCKED'
  | 'CANCELLED';

export type Priority = 
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'URGENT';

export type TaskViewMode = 'list' | 'board' | 'calendar' | 'gantt';

export interface TaskFilters {
  status?: TaskStatus[];
  priority?: Priority[];
  assignedTo?: string[];
  projectId?: string[];
  tags?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  search?: string;
  isOverdue?: boolean;
  isBlocked?: boolean;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  projectId?: string;
  assignedTo?: string;
  dueDate?: string;
  startDate?: string;
  estimatedHours?: number;
  tags: string[];
  subtasks?: CreateSubTaskData[];
  dependencies?: string[];
}

export interface CreateSubTaskData {
  title: string;
  assignedTo?: string;
  dueDate?: string;
}

export interface UpdateTaskData extends Partial<CreateTaskData> {
  id: string;
  progress?: number;
  actualHours?: number;
  completedDate?: string;
  isBlocked?: boolean;
  blockedReason?: string;
}

export interface TaskStats {
  total: number;
  byStatus: Record<TaskStatus, number>;
  byPriority: Record<Priority, number>;
  overdue: number;
  completedToday: number;
  completedThisWeek: number;
  completedThisMonth: number;
  averageCompletionTime: number; // in hours
  totalEstimatedHours: number;
  totalActualHours: number;
  productivityRate: number; // percentage
}

export interface TaskBoard {
  id: string;
  name: string;
  columns: TaskColumn[];
  projectId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskColumn {
  id: string;
  title: string;
  status: TaskStatus;
  order: number;
  color?: string;
  limit?: number; // WIP limit
  tasks: Task[];
}

export interface TaskActivity {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: TaskActivityType;
  description: string;
  oldValue?: any;
  newValue?: any;
  createdAt: string;
}

export type TaskActivityType = 
  | 'CREATED'
  | 'UPDATED'
  | 'STATUS_CHANGED'
  | 'ASSIGNED'
  | 'UNASSIGNED'
  | 'COMMENT_ADDED'
  | 'ATTACHMENT_ADDED'
  | 'ATTACHMENT_REMOVED'
  | 'SUBTASK_ADDED'
  | 'SUBTASK_COMPLETED'
  | 'DEPENDENCY_ADDED'
  | 'DEPENDENCY_REMOVED'
  | 'BLOCKED'
  | 'UNBLOCKED'
  | 'COMPLETED'
  | 'REOPENED';

export interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  tasks: CreateTaskData[];
  createdBy: string;
  createdAt: string;
  isPublic: boolean;
  tags: string[];
  usageCount: number;
}