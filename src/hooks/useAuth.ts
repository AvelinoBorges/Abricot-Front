/**
 * Hook personnalisé pour les fonctionnalités d'authentification courantes
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export interface UseAuthGuardOptions {
  requireAuth?: boolean;
  redirectTo?: string;
  allowedRoles?: Array<'admin' | 'manager' | 'developer' | 'designer' | 'qa'>;
}

export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const {
    requireAuth = true,
    redirectTo = requireAuth ? '/auth/login' : '/dashboard',
    allowedRoles
  } = options;

  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    // Vérifier l'authentification
    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    if (!requireAuth && isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    // Vérifier les rôles
    if (requireAuth && isAuthenticated && allowedRoles && user) {
      if (!allowedRoles.includes(user.role)) {
        router.push('/dashboard'); // Redirection par défaut
        return;
      }
    }

    setIsChecking(false);
  }, [isAuthenticated, isLoading, user, requireAuth, allowedRoles, redirectTo, router]);

  return {
    isChecking: isLoading || isChecking,
    hasAccess: !isChecking && (!requireAuth || isAuthenticated),
    user,
    isAuthenticated
  };
}

// Hook pour vérifier les permissions
export function usePermissions() {
  const { user } = useAuth();

  const hasRole = (role: string | string[]) => {
    if (!user) return false;
    
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    
    return user.role === role;
  };

  const isAdmin = () => hasRole('admin');
  const isManager = () => hasRole(['admin', 'manager']);
  const canManageTeam = () => hasRole(['admin', 'manager']);
  const canViewReports = () => hasRole(['admin', 'manager']);
  const canUseAI = () => true; // Tous les utilisateurs peuvent utiliser l'IA

  return {
    hasRole,
    isAdmin,
    isManager,
    canManageTeam,
    canViewReports,
    canUseAI,
    currentRole: user?.role
  };
}

// Hook pour les actions d'authentification
export function useAuthActions() {
  const { login, register, logout, clearError } = useAuth();
  const router = useRouter();

  const handleLogin = async (credentials: any) => {
    try {
      await login(credentials);
      router.push('/dashboard');
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur de connexion'
      };
    }
  };

  const handleRegister = async (data: any) => {
    try {
      await register(data);
      router.push('/dashboard');
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur d\'inscription'
      };
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/auth/login');
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur de déconnexion'
      };
    }
  };

  return {
    handleLogin,
    handleRegister,
    handleLogout,
    clearError
  };
}