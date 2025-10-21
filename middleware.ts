import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Routes qui nécessitent une authentification
const protectedPaths = [
  '/dashboard',
  '/projects',
  '/tasks',
  '/calendar',
  '/team',
  '/reports',
  '/ai',
  '/settings'
];

// Routes publiques (pas d'authentification requise)
const publicPaths = [
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/reset-password'
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  console.log('Middleware: Verificando acesso a:', pathname);
  
  // Verificar se é uma rota protegida
  const isProtectedPath = protectedPaths.some(path => 
    pathname.startsWith(path)
  );

  const isPublicPath = publicPaths.some(path => 
    pathname.startsWith(path)
  );

  console.log('Middleware: É rota protegida:', isProtectedPath);
  console.log('Middleware: É rota pública:', isPublicPath);

  // Redirection de la racine vers login
  if (pathname === '/') {
    console.log('Middleware: Redirecionando raiz para login');
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Permitir acesso a todas as outras rotas por enquanto
  // A verificação de autenticação será feita no lado do cliente
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Correspondre à toutes les routes de requête sauf pour celles commençant par :
     * - api (routes API)
     * - _next/static (fichiers statiques)
     * - _next/image (fichiers d'optimisation d'image)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};