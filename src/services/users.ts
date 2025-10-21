/**
 * Service de gestion des utilisateurs
 */

import { apiClient, API_ENDPOINTS, handleApiError } from '@/lib/api';

export interface User {
  id: string;
  name: string;
  email: string;
}

class UserService {
  /**
   * Récupérer tous les utilisateurs
   */
  async getUsers(): Promise<User[]> {
    try {
      const response = await apiClient.get<User[]>('/api/users');
      return response.data;
    } catch (error: any) {
      throw handleApiError(error);
    }
  }

  /**
   * Récupérer un utilisateur par son ID
   */
  async getUserById(userId: string): Promise<User> {
    try {
      const response = await apiClient.get<User>(API_ENDPOINTS.USER_BY_ID(userId));
      return response.data;
    } catch (error: any) {
      throw handleApiError(error);
    }
  }

  /**
   * Buscar email de um usuário por ID
   */
  async getUserEmail(userId: string): Promise<string> {
    try {
      const user = await this.getUserById(userId);
      return user.email;
    } catch (error) {
      throw error;
    }
  }
}

// Exporter une instance unique du service
export const userService = new UserService();
export default userService;
