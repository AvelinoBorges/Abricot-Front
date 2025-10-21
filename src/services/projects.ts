/**
 * Service de gestion des projets
 */

import { apiClient, API_ENDPOINTS, handleApiError } from '@/lib/api';
import { Project, CreateProjectData, UpdateProjectData, ProjectStats } from '@/types/project';

class ProjectService {
  /**
   * Récupérer tous les projets
   */
  async getProjects(): Promise<Project[]> {
    try {
      const response = await apiClient.get<Project[]>(API_ENDPOINTS.PROJECTS);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Récupérer un projet par son ID
   */
  async getProjectById(id: string): Promise<Project> {
    try {
      const response = await apiClient.get<Project>(API_ENDPOINTS.PROJECT_BY_ID(id));
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Créer un nouveau projet
   */
  async createProject(data: CreateProjectData): Promise<Project> {
    try {
      const response = await apiClient.post<Project>(API_ENDPOINTS.PROJECTS, data);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Mettre à jour un projet
   */
  async updateProject(data: UpdateProjectData): Promise<Project> {
    try {
      const { id, ...updateData } = data;
      const response = await apiClient.put<Project>(
        API_ENDPOINTS.PROJECT_BY_ID(id),
        updateData
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Supprimer un projet
   */
  async deleteProject(id: string): Promise<void> {
    try {
      await apiClient.delete(API_ENDPOINTS.PROJECT_BY_ID(id));
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Récupérer les contributeurs d'un projet
   */
  async getProjectContributors(id: string) {
    try {
      const response = await apiClient.get(API_ENDPOINTS.PROJECT_CONTRIBUTORS(id));
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Ajouter un membre à un projet (por email)
   */
  async addProjectMember(projectId: string, emailOrUserId: string, role: string = 'CONTRIBUTOR') {
    try {
      // Verificar se é email (contém @) ou userId
      const isEmail = emailOrUserId.includes('@');
      
      const response = await apiClient.post(`/api/projects/${projectId}/members`, {
        email: isEmail ? emailOrUserId : emailOrUserId, // Backend espera email
        role
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Adicionar múltiplos membros a um projeto
   */
  async addProjectMembers(projectId: string, userIdsOrEmails: string[], role: string = 'CONTRIBUTOR') {
    try {
      // Importar userService
      const { userService } = await import('./users');
      
      // Récupérer les emails pour chaque userId
      const promises = userIdsOrEmails.map(async (userIdOrEmail) => {
        // Si c'est déjà un email, l'utiliser directement
        if (userIdOrEmail.includes('@')) {
          return this.addProjectMember(projectId, userIdOrEmail, role);
        }
        
        // Sinon, récupérer l'email de l'utilisateur
        try {
          const email = await userService.getUserEmail(userIdOrEmail);
          return this.addProjectMember(projectId, email, role);
        } catch (error) {
          return this.addProjectMember(projectId, userIdOrEmail, role);
        }
      });
      
      await Promise.all(promises);
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Remover um membro de um projeto
   */
  async removeProjectMember(projectId: string, userId: string) {
    try {
      await apiClient.delete(`/api/projects/${projectId}/members/${userId}`);
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Récupérer les tâches d'un projet
   */
  async getProjectTasks(projectId: string) {
    try {
      const response = await apiClient.get(API_ENDPOINTS.TASKS_BY_PROJECT(projectId));
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Récupérer les statistiques des projets
   */
  async getProjectStats(): Promise<ProjectStats> {
    try {
      const response = await apiClient.get<ProjectStats>(`${API_ENDPOINTS.PROJECTS}/stats`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }
}

// Exporter une instance unique du service
export const projectService = new ProjectService();
export default projectService;
