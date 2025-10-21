/**
 * Service de gestion des tâches
 */

import { apiClient, API_ENDPOINTS, handleApiError } from '@/lib/api';
import { projectService } from './projects';

export interface CreateTaskData {
  title: string;
  description: string;
  dueDate: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  assigneeIds?: string[];
  projectId: string;
}

export interface UpdateTaskData {
  id: string;
  title?: string;
  description?: string;
  dueDate?: string;
  status?: 'TODO' | 'IN_PROGRESS' | 'DONE';
  assigneeIds?: string[];
  projectId?: string; // Necessário para algumas rotas do backend
}

class TaskService {
  /**
   * Créer une nouvelle tâche dans un projet
   */
  async createTask(data: CreateTaskData) {
    try {
      // Converter data para ISO completo se necessário
      let dueDateISO = data.dueDate;
      if (data.dueDate && !data.dueDate.includes('T')) {
        // Si la date n'a pas d'heure, ajouter une heure par défaut (midi UTC)
        dueDateISO = `${data.dueDate}T12:00:00.000Z`;
      }
      
      // Essayer avec différents formats pour la compatibilité
      const taskData: any = {
        title: data.title,
        description: data.description,
        dueDate: dueDateISO,
        status: data.status,
        priority: 'MEDIUM' // Ajouter une priorité par défaut
      };
      
      // Ajouter les assignés s'ils ont été fournis
      if (data.assigneeIds && data.assigneeIds.length > 0) {
        taskData.assigneeIds = data.assigneeIds;
      }
      let response;
      try {
        response = await apiClient.post(
          `/api/projects/${data.projectId}/tasks`,
          taskData
        );
      } catch (error: any) {
        // Si l'erreur est INVALID_ASSIGNEES, essayer d'ajouter les utilisateurs comme membres d'abord
        if (error.response?.data?.error === 'INVALID_ASSIGNEES' && data.assigneeIds && data.assigneeIds.length > 0) {
          try {
            // Ajouter chaque assignee comme membre du projet
            await projectService.addProjectMembers(data.projectId, data.assigneeIds, 'CONTRIBUTOR');
            // Essayer de créer la tâche à nouveau
            response = await apiClient.post(
              `/api/projects/${data.projectId}/tasks`,
              taskData
            );
          } catch (addMemberError) {
            throw error; // Lancer l'erreur originale
          }
        } else {
          throw error;
        }
      }
      
      // Vérifier si le statut a été respecté
      const responseData = response.data as any;
      const createdTask = responseData.data?.task || responseData.task || responseData;
      
      // Vérifier si nous devons faire des mises à jour
      const needsStatusUpdate = createdTask.status !== data.status;
      const needsAssigneesUpdate = data.assigneeIds && data.assigneeIds.length > 0 && 
                                   (!createdTask.assignees || createdTask.assignees.length === 0);
      
      if ((needsStatusUpdate || needsAssigneesUpdate) && createdTask.id) {
        if (needsStatusUpdate) {
        }
        
        if (needsAssigneesUpdate) {
        }
        
        try {
          // Preparar dados para update
          const updateData: any = {
            id: createdTask.id,
            projectId: data.projectId
          };
          
          if (needsStatusUpdate) {
            updateData.status = data.status;
          }
          
          if (needsAssigneesUpdate) {
            updateData.assigneeIds = data.assigneeIds;
          }
          
          // Fazer update dos campos que o backend ignorou
          await this.updateTask(updateData);
          
          
          // Mettre à jour l'objet de réponse
          if (needsStatusUpdate) {
            if (responseData.data?.task) {
              responseData.data.task.status = data.status;
            } else if (responseData.task) {
              responseData.task.status = data.status;
            } else {
              responseData.status = data.status;
            }
          }
          
          if (needsAssigneesUpdate && data.assigneeIds) {
            if (responseData.data?.task) {
              responseData.data.task.assignees = data.assigneeIds.map(id => ({ userId: id }));
            } else if (responseData.task) {
              responseData.task.assignees = data.assigneeIds.map(id => ({ userId: id }));
            }
          }
        } catch (updateError) {
        }
      } else {
      }
      
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Récupérer toutes les tâches d'un projet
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
   * Récupérer une tâche par son ID
   */
  async getTaskById(id: string, projectId?: string) {
    try {
      // Se temos projectId, adicionar como query parameter
      const url = projectId 
        ? `${API_ENDPOINTS.TASK_BY_ID(id)}?projectId=${projectId}`
        : API_ENDPOINTS.TASK_BY_ID(id);
      
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Mettre à jour une tâche
   */
  async updateTask(data: UpdateTaskData) {
    try {
      const { id, projectId, ...updateData } = data;
      // Incluir projectId no body se fornecido (API route precisa dele)
      const body = projectId ? { ...updateData, projectId } : updateData;
      
      const response = await apiClient.put(API_ENDPOINTS.TASK_BY_ID(id), body);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }

  /**
   * Supprimer une tâche
   */
  async deleteTask(id: string, projectId?: string) {
    try {
      // Se temos projectId, adicionar como query parameter
      const url = projectId 
        ? `${API_ENDPOINTS.TASK_BY_ID(id)}?projectId=${projectId}`
        : API_ENDPOINTS.TASK_BY_ID(id);
      
      await apiClient.delete(url);
    } catch (error) {
      throw handleApiError(error);
    }
  }
}

export const taskService = new TaskService();
