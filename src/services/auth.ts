/**
 * Service d'authentification
 */

import { LoginCredentials, RegisterData, AuthResponse, User } from '@/types/auth';

const API_BASE_URL = '/api';

class AuthService {
  private getStoredToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('abricot_token');
  }

  private setStoredToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('abricot_token', token);
  }

  private setUserRole(role: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('abricot_user_role', role);
  }

  private removeStoredToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('abricot_token');
    localStorage.removeItem('abricot_refresh_token');
    localStorage.removeItem('abricot_user');
    localStorage.removeItem('abricot_user_role');
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const token = this.getStoredToken();
      if (!token) {
        return null;
      }

      // D'abord, essayer de récupérer les données du localStorage
      const storedUser = localStorage.getItem('abricot_user');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          return user;
        } catch (e) {
        }
      }

      // Se não tiver no localStorage, tenta a API
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        // Não limpa auth aqui para manter sessão local
        return storedUser ? JSON.parse(storedUser) : null;
      }

      const user: User = await response.json();
      // Stocker l'utilisateur localement pour cache
      localStorage.setItem('abricot_user', JSON.stringify(user));
      return user;
    } catch (error) {
      // Em caso de erro de rede, tenta usar dados do localStorage
      const storedUser = localStorage.getItem('abricot_user');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          return user;
        } catch (e) {
        }
      }
      
      return null;
    }
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const url = `${API_BASE_URL}/auth/login`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
        credentials: 'include', // Importante para receber cookies do servidor
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Email ou mot de passe incorrect');
      }

      const data: AuthResponse = await response.json();
      
      // Stocker le token et utilisateur (localStorage)
      this.setStoredToken(data.token);
      this.setUserRole(data.user.role);
      localStorage.setItem('abricot_user', JSON.stringify(data.user));
      if (data.refreshToken) {
        localStorage.setItem('abricot_refresh_token', data.refreshToken);
      }
      return data;
    } catch (error) {
      throw error;
    }
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur lors de l\'inscription');
      }

      const result = await response.json();
      
      // Backend retorna: { success, message, data: { user, token } }
      const authData = result.data || result;
      const token = authData.token;
      const user = authData.user;
      
      // Stocker le token et utilisateur
      this.setStoredToken(token);
      this.setUserRole(user.role || 'developer');
      localStorage.setItem('abricot_user', JSON.stringify(user));
      if (authData.refreshToken) {
        localStorage.setItem('abricot_refresh_token', authData.refreshToken);
      }

      return {
        token,
        user,
        refreshToken: authData.refreshToken,
      };
    } catch (error) {
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      const token = this.getStoredToken();
      if (token) {
        // Optionnel: informer le serveur de la déconnexion
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }).catch(() => {
          // Ignorer les erreurs de déconnexion côté serveur
        });
      }
    } catch (error) {
    } finally {
      // Toujours nettoyer le stockage local
      this.clearAuth();
    }
  }

  clearAuth(): void {
    this.removeStoredToken();
  }

  async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = localStorage.getItem('abricot_refresh_token');
      if (!refreshToken) {
        return null;
      }

      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        this.clearAuth();
        return null;
      }

      const data = await response.json();
      this.setStoredToken(data.token);
      
      if (data.refreshToken) {
        localStorage.setItem('abricot_refresh_token', data.refreshToken);
      }

      return data.token;
    } catch (error) {
      this.clearAuth();
      return null;
    }
  }

  isAuthenticated(): boolean {
    return !!this.getStoredToken();
  }

  getToken(): string | null {
    return this.getStoredToken();
  }

  async forgotPassword(email: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur lors de l\'envoi de l\'email');
      }
    } catch (error) {
      throw error;
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, newPassword }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur lors de la réinitialisation');
      }
    } catch (error) {
      throw error;
    }
  }

  async updateProfile(data: {
    firstName: string;
    lastName: string;
    email: string;
    currentPassword?: string;
    newPassword?: string;
  }): Promise<User> {
    try {
      const token = this.getStoredToken();
      if (!token) {
        throw new Error('Non authentifié');
      }

      const response = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur lors de la mise à jour du profil');
      }

      const result = await response.json();
      const updatedUser = result.user;

      // Mettre à jour l'utilisateur dans le localStorage SANS SUPPRIMER LE TOKEN
      localStorage.setItem('abricot_user', JSON.stringify(updatedUser));

      return updatedUser;
    } catch (error) {
      throw error;
    }
  }
}

export const authService = new AuthService();
export default authService;