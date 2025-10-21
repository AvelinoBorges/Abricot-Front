import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/contexts/AuthContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Abricot - Gestion de tâches boostée à l\'IA',
    template: '%s | Abricot'
  },
  description: 'Optimisez vos projets et votre productivité avec notre plateforme de gestion de tâches intelligente.',
  keywords: ['gestion de tâches', 'productivité', 'IA', 'projets', 'collaboration'],
  authors: [{ name: 'Abricot Team' }],
  creator: 'Abricot',
  publisher: 'Abricot',
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-neutral-50 font-sans antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1F1F1F',
              color: '#FFFFFF',
              fontSize: '14px',
            },
            success: {
              style: {
                background: '#27AE60',
              },
            },
            error: {
              style: {
                background: '#EF4444',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
