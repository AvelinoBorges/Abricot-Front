/**
 * Composant Layout principal - Structure de page de l'application
 * Combine Header, Sidebar et zone de contenu
 */

'use client';

import React, { useState } from 'react';
import Header from './Header';
import { Sidebar } from './Sidebar';
import { themeUtils } from '@/lib/theme';

export interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  showSidebar?: boolean;
  pageTitle?: string;
  pageSubtitle?: string;
  headerActions?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  className,
  showSidebar = true,
  pageTitle,
  pageSubtitle,
  headerActions,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Sidebar */}
      {showSidebar && (
        <Sidebar
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />
      )}

      {/* Contenu principal */}
      <div className={themeUtils.cn(
        'flex-1 flex flex-col min-w-0',
        showSidebar ? 'lg:ml-0' : '',
        className
      )}>
        {/* Header */}
        <Header
          onMenuToggle={toggleSidebar}
          showMenuButton={showSidebar}
        />

        {/* Page Header optionnel */}
        {(pageTitle || pageSubtitle || headerActions) && (
          <div className="bg-neutral-white border-b border-neutral-200 px-4 lg:px-6 py-6">
            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                {pageTitle && (
                  <h1 className="text-h4 font-semibold text-neutral-950 truncate">
                    {pageTitle}
                  </h1>
                )}
                {pageSubtitle && (
                  <p className="mt-1 text-body-m text-neutral-600">
                    {pageSubtitle}
                  </p>
                )}
              </div>
              {headerActions && (
                <div className="ml-4 flex-shrink-0">
                  {headerActions}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Zone de contenu */}
        <main className="flex-1 relative overflow-y-auto">
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

/**
 * Composant PageContainer pour structurer le contenu des pages
 */
export interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className,
  maxWidth = 'full',
  padding = 'lg',
}) => {
  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    '2xl': 'max-w-7xl',
    full: 'max-w-none',
  };

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'px-4 py-6 lg:px-6 lg:py-8',
  };

  return (
    <div className={themeUtils.cn(
      'mx-auto w-full',
      maxWidthClasses[maxWidth],
      paddingClasses[padding],
      className
    )}>
      {children}
    </div>
  );
};

/**
 * Composant Section pour structurer le contenu par sections
 */
export interface SectionProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
  spacing?: 'sm' | 'md' | 'lg';
}

export const Section: React.FC<SectionProps> = ({
  children,
  title,
  subtitle,
  actions,
  className,
  spacing = 'md',
}) => {
  const spacingClasses = {
    sm: 'space-y-4',
    md: 'space-y-6',
    lg: 'space-y-8',
  };

  return (
    <section className={themeUtils.cn(spacingClasses[spacing], className)}>
      {(title || subtitle || actions) && (
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            {title && (
              <h2 className="text-h5 font-semibold text-neutral-950">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-body-s text-neutral-600">
                {subtitle}
              </p>
            )}
          </div>
          {actions && (
            <div className="ml-4 flex-shrink-0">
              {actions}
            </div>
          )}
        </div>
      )}
      <div>
        {children}
      </div>
    </section>
  );
};

/**
 * Composant LoadingLayout pour les états de chargement
 */
export const LoadingLayout: React.FC = () => {
  return (
    <Layout>
      <PageContainer>
        <div className="animate-pulse space-y-6">
          {/* Skeleton du header */}
          <div className="space-y-3">
            <div className="h-8 bg-neutral-200 rounded w-1/3"></div>
            <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
          </div>
          
          {/* Skeleton des cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-neutral-white p-6 rounded-md border border-neutral-200 space-y-4">
                <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
                <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
                <div className="h-20 bg-neutral-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </Layout>
  );
};

/**
 * Composant ErrorLayout pour les pages d'erreur
 */
export interface ErrorLayoutProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const ErrorLayout: React.FC<ErrorLayoutProps> = ({
  title = 'Une erreur est survenue',
  message = 'Nous rencontrons des difficultés techniques. Veuillez réessayer plus tard.',
  actionLabel = 'Réessayer',
  onAction,
}) => {
  return (
    <Layout>
      <PageContainer maxWidth="md" className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 mx-auto bg-system-error-red-light rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-system-error-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.963-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-h4 font-semibold text-neutral-950">{title}</h1>
            <p className="text-body-m text-neutral-600">{message}</p>
          </div>
          
          {onAction && (
            <button
              onClick={onAction}
              className="btn-primary"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </PageContainer>
    </Layout>
  );
};

export default Layout;
