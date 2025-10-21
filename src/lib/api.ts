import axios from 'axios';
import Cookies from 'js-cookie';

// Configuration de base pour les appels API
// No lado do cliente, usa o proxy Next.js (rotas /api)
// No lado do servidor, usa o backend direto
const API_BASE_URL = typeof window !== 'undefined' 
  ? '' // Cliente: usa rotas relativas (/api/projects)
  : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'; // Servidor: backend direto

// Instance Axios configurée
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Importante: Envia cookies nas requisições
});

// Intercepteur pour ajouter le token d'authentification
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('abricot_token');
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide, rediriger vers la connexion
      Cookies.remove('abricot_token');
      localStorage.removeItem('abricot_user');
      localStorage.removeItem('abricot_user_role');
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

// Endpoints API
export const API_ENDPOINTS = {
  // Authentification
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  LOGOUT: '/api/auth/logout',
  PROFILE: '/api/auth/profile',
  
  // Projets
  PROJECTS: '/api/projects',
  PROJECT_BY_ID: (id: string) => `/api/projects/${id}`,
  PROJECT_CONTRIBUTORS: (id: string) => `/api/projects/${id}/contributors`,
  
  // Tâches
  TASKS: '/api/tasks',
  TASK_BY_ID: (id: string) => `/api/tasks/${id}`,
  TASKS_BY_PROJECT: (projectId: string) => `/api/projects/${projectId}/tasks`,
  TASK_COMMENTS: (id: string) => `/api/tasks/${id}/comments`,
  
  // Commentaires
  COMMENTS: '/api/comments',
  COMMENT_BY_ID: (id: string) => `/api/comments/${id}`,
  
  // Utilisateurs
  USERS: '/api/users',
  USER_BY_ID: (id: string) => `/api/users/${id}`,
  
  // IA
  AI_GENERATE_TASKS: '/api/ai/generate-tasks',
  
  // Dashboard
  DASHBOARD_STATS: '/api/dashboard/stats',
  USER_TASKS: '/api/dashboard/tasks',
} as const;

// Types pour les réponses d'erreur
export interface ApiErrorResponse {
  message: string;
  code?: string;
  details?: any;
}

// Fonction utilitaire pour gérer les erreurs API
export function handleApiError(error: any): ApiErrorResponse {
  if (error.response?.data) {
    return error.response.data;
  }
  
  if (error.message) {
    return {
      message: error.message,
      code: 'NETWORK_ERROR',
    };
  }
  
  return {
    message: 'Une erreur inattendue s\'est produite',
    code: 'UNKNOWN_ERROR',
  };
}