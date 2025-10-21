/**
 * Composant Sidebar - Navigation latérale principale
 * Contient le logo, les liens de navigation et les actions rapides
 */

import React from 'react';
import { LogoWithText, Badge } from '@/components/ui';
import { themeUtils } from '@/lib/theme';

export interface SidebarProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
  isActive?: boolean;
}

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Tableau de bord',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v1H8V5z" />
      </svg>
    ),
    href: '/dashboard',
    isActive: true,
  },
  {
    id: 'projects',
    label: 'Projets',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    href: '/projects',
    badge: 12,
  },
  {
    id: 'tasks',
    label: 'Tâches',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    href: '/tasks',
    badge: 5,
  },
  {
    id: 'calendar',
    label: 'Calendrier',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    href: '/calendar',
  },
  {
    id: 'team',
    label: 'Équipe',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    href: '/team',
  },
  {
    id: 'reports',
    label: 'Rapports',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    href: '/reports',
  },
];

const quickActions = [
  {
    id: 'new-project',
    label: 'Nouveau projet',
    icon: '+',
    href: '/projects/new',
  },
  {
    id: 'new-task',
    label: 'Nouvelle tâche',
    icon: '✓',
    href: '/tasks/new',
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  className,
  isOpen = true,
  onClose,
}) => {
  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={themeUtils.cn(
          'fixed lg:static inset-y-0 left-0 z-50',
          'w-64 bg-neutral-white border-r border-neutral-200 shadow-menu',
          'transform transition-transform duration-300 ease-in-out lg:transform-none',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          className
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header avec logo */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-200">
            <LogoWithText size="md" />
            
            {/* Bouton fermer pour mobile */}
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-md hover:bg-neutral-100 transition-colors"
              aria-label="Fermer le menu"
            >
              <svg className="w-5 h-5 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation principale */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={themeUtils.cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-md text-s font-medium transition-all duration-200',
                  item.isActive
                    ? 'bg-neutral-950 text-neutral-white'
                    : 'text-neutral-700 hover:bg-brand-light-orange hover:text-brand-dark-orange'
                )}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <Badge count={item.badge} size="sm" variant="primary" />
                )}
              </a>
            ))}
          </nav>

          {/* Section Actions rapides */}
          <div className="px-4 py-4 border-t border-neutral-200">
            <h3 className="text-xs font-medium text-neutral-600 uppercase tracking-wider mb-3">
              Actions rapides
            </h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <a
                  key={action.id}
                  href={action.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-s font-medium text-neutral-700 hover:bg-brand-light-orange hover:text-brand-dark-orange transition-all duration-200"
                >
                  <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-brand-main-orange text-neutral-white rounded text-xs font-bold">
                    {action.icon}
                  </span>
                  <span className="flex-1 truncate">{action.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Section IA en bas */}
          <div className="px-4 py-4 border-t border-neutral-200">
            <div className="bg-gradient-to-r from-brand-light-orange to-brand-main-orange p-4 rounded-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-neutral-white rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-dark-orange" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7V10C2 16 6 20.5 12 22C18 20.5 22 16 22 10V7L12 2Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-s font-semibold text-neutral-950">Assistant IA</h4>
                  <p className="text-xs text-neutral-700">Générez des tâches intelligemment</p>
                </div>
              </div>
              <button className="w-full bg-neutral-white text-brand-dark-orange text-xs font-medium py-2 px-3 rounded hover:bg-neutral-100 transition-colors">
                Essayer maintenant
              </button>
            </div>
          </div>

          {/* Footer avec version */}
          <div className="px-4 py-3 border-t border-neutral-200">
            <p className="text-xs text-neutral-600 text-center">
              Abricot v1.0.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
