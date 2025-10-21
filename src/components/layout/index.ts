/**
 * Index des composants de layout
 * Exporte tous les composants de structure et de navigation
 */

export { default as Header } from './Header';
export { default as Footer } from './Footer';

export { Sidebar } from './Sidebar';
export type { SidebarProps } from './Sidebar';

export { 
  Layout, 
  PageContainer, 
  Section, 
  LoadingLayout, 
  ErrorLayout 
} from './Layout';
export type { 
  LayoutProps, 
  PageContainerProps, 
  SectionProps, 
  ErrorLayoutProps 
} from './Layout';