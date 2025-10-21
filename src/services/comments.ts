import { apiClient } from '@/lib/api';
import { TaskComment } from '@/types/task';

export interface AddCommentData {
  projectId: string;
  taskId: string;
  content: string;
}

export interface CommentsResponse {
  success: boolean;
  message?: string;
  data?: {
    comments: TaskComment[];
  };
  error?: string;
}

export interface AddCommentResponse {
  success: boolean;
  message?: string;
  data?: {
    comment: TaskComment;
  };
  error?: string;
}

/**
 * Service para gerenciar comentários de tarefas
 */
export const commentsService = {
  /**
   * Buscar comentários de uma tarefa
   */
  async getComments(projectId: string, taskId: string): Promise<TaskComment[]> {
    try {
      const response = await apiClient.get<CommentsResponse>(
        `/api/tasks/${taskId}/comments?projectId=${projectId}`
      );

      if (response.data.success && response.data.data?.comments) {
        return response.data.data.comments;
      }
      return [];
    } catch (error: any) {
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Erro ao buscar comentários'
      );
    }
  },

  /**
   * Adicionar um comentário a uma tarefa
   */
  async addComment(data: AddCommentData): Promise<TaskComment> {
    try {
      const response = await apiClient.post<AddCommentResponse>(
        `/api/tasks/${data.taskId}/comments?projectId=${data.projectId}`,
        {
          content: data.content
        }
      );

      if (response.data.success && response.data.data?.comment) {
        return response.data.data.comment;
      }

      throw new Error('Resposta inválida do servidor');
    } catch (error: any) {
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Erro ao adicionar comentário'
      );
    }
  },

  /**
   * Deletar um comentário
   */
  async deleteComment(projectId: string, taskId: string, commentId: string): Promise<void> {
    try {
      const response = await apiClient.delete<{ success: boolean }>(
        `/api/tasks/${taskId}/comments/${commentId}?projectId=${projectId}`
      );

      if (response.data.success) {
        return;
      }

      throw new Error('Erro ao deletar comentário');
    } catch (error: any) {
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Erro ao deletar comentário'
      );
    }
  },

  /**
   * Editar um comentário
   */
  async updateComment(
    projectId: string,
    taskId: string, 
    commentId: string, 
    content: string
  ): Promise<TaskComment> {
    try {
      const response = await apiClient.put<AddCommentResponse>(
        `/api/tasks/${taskId}/comments/${commentId}?projectId=${projectId}`,
        { content }
      );

      if (response.data.success && response.data.data?.comment) {
        return response.data.data.comment;
      }

      throw new Error('Erro ao editar comentário');
    } catch (error: any) {
      throw new Error(
        error.response?.data?.error || 
        error.message || 
        'Erro ao editar comentário'
      );
    }
  }
};
