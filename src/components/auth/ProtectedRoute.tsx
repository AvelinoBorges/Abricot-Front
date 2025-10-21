/**
 * Middleware de protection des routes
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
  allowedRoles?: Array<'admin' | 'manager' | 'developer' | 'designer' | 'qa'>;
}

export function ProtectedRoute({ 
  children, 
  requireAuth = true, 
  redirectTo = '/auth/login',
  allowedRoles 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    // Redirection si authentification requise mais utilisateur non connecté
    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo);
      return;
    }

    // Redirection si utilisateur connecté mais accès page publique
    if (!requireAuth && isAuthenticated) {
      router.push('/dashboard');
      return;
    }

    // Vérification des rôles si spécifiés
    if (requireAuth && isAuthenticated && allowedRoles && user) {
      if (!allowedRoles.includes(user.role)) {
        router.push('/dashboard'); // Redirection vers dashboard si rôle non autorisé
        return;
      }
    }
  }, [isAuthenticated, isLoading, user, requireAuth, allowedRoles, redirectTo, router]);

  // Afficher le loading pendant la vérification
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="w-8 h-8 bg-brand-main-orange rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-neutral-600">Chargement...</p>
        </div>
      </div>
    );
  }

  // Ne pas afficher le contenu si redirection en cours
  if (requireAuth && !isAuthenticated) {
    return null;
  }

  if (!requireAuth && isAuthenticated) {
    return null;
  }

  if (requireAuth && isAuthenticated && allowedRoles && user && !allowedRoles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
}
