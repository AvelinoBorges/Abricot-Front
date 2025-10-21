/**
 * Types pour les projets retournés par le backend réel
 */

export interface BackendProject {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  ownerId: string;
  owner: {
    id: string;
    email: string;
    name: string;
  };
  members: BackendProjectMember[];
  _count: {
    tasks: number;
  };
  userRole: 'ADMIN' | 'CONTRIBUTOR' | 'VIEWER';
  completedTasksCount?: number; // Adicionado pela API proxy
}

export interface BackendProjectMember {
  id: string;
  role: 'ADMIN' | 'CONTRIBUTOR' | 'VIEWER';
  joinedAt: string;
  userId: string;
  projectId: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface BackendProjectsResponse {
  success: boolean;
  message: string;
  data: {
    projects: BackendProject[];
  };
}

export interface BackendProjectResponse {
  success: boolean;
  message: string;
  data: {
    project: BackendProject;
  };
}
