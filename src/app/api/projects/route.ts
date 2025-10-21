import { NextRequest, NextResponse } from 'next/server';

// URL do backend real
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * Proxy para encaminhar requisições ao backend real
 * Esta rota atua como um proxy para o backend, adicionando o token de autenticação
 */

/**
 * GET /api/projects
 * Récupérer tous les projets du backend réel
 */
export async function GET(request: NextRequest) {
  try {
    const allCookies = request.cookies.getAll();
    // Obtenir le token d'authentification du cookie ou de l'en-tête
    const authHeader = request.headers.get('authorization');
    const token = request.cookies.get('abricot_token')?.value;
    
    // Essayer également avec d'autres noms de cookie possibles
    const tokenAlt = request.cookies.get('token')?.value || 
                     request.cookies.get('auth_token')?.value ||
                     request.cookies.get('jwt')?.value;

    // Préparer les en-têtes pour le backend
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const finalToken = token || tokenAlt;
    
    if (authHeader) {
      headers['Authorization'] = authHeader;
    } else if (finalToken) {
      headers['Authorization'] = `Bearer ${finalToken}`;
    }

    // Fazer requisição ao backend real (sem /api no caminho)
    const response = await fetch(`${BACKEND_URL}/projects`, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao buscar projetos' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao buscar projetos' },
        { status: response.status }
      );
    }

    const responseData = await response.json();
    // Backend retorna: { success: true, message: '...', data: { projects: [...] } }
    let projects = responseData.data?.projects || responseData.projects || responseData;
    // Enriquecer projetos com informação de tarefas completadas
    const projectsWithProgress = await Promise.all(
      projects.map(async (project: any) => {
        try {
          const tasksResponse = await fetch(`${BACKEND_URL}/projects/${project.id}/tasks`, {
            headers: {
              'Authorization': headers['Authorization'] || '',
            },
          });
          
          if (tasksResponse.ok) {
            const tasksData = await tasksResponse.json();
            const tasks = tasksData.data?.tasks || [];
            const completedCount = tasks.filter((task: any) => task.status === 'DONE').length;
            
            return {
              ...project,
              completedTasksCount: completedCount,
            };
          }
        } catch (error) {
        }
        
        return {
          ...project,
          completedTasksCount: 0,
        };
      })
    );
    
    return NextResponse.json(projectsWithProgress, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/projects
 * Créer un nouveau projet no backend réel
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const allCookies = request.cookies.getAll();
    // Obtenir le token d'authentification
    const authHeader = request.headers.get('authorization');
    const token = request.cookies.get('abricot_token')?.value;
    const tokenAlt = request.cookies.get('token')?.value || 
                     request.cookies.get('auth_token')?.value;

    // Préparer les en-têtes pour le backend
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const finalToken = token || tokenAlt;

    if (authHeader) {
      headers['Authorization'] = authHeader;
    } else if (finalToken) {
      headers['Authorization'] = `Bearer ${finalToken}`;
    }
    // Fazer requisição ao backend real (sem /api no caminho)
    const response = await fetch(`${BACKEND_URL}/projects`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao criar projeto' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao criar projeto' },
        { status: response.status }
      );
    }

    const responseData = await response.json();
    
    // Backend retorna: { success: true, message: '...', data: { project: {...} } }
    const project = responseData.data?.project || responseData.project || responseData;
    // Enriquecer com completedTasksCount (projeto novo = 0 tarefas)
    const enrichedProject = {
      ...project,
      completedTasksCount: 0,
    };
    
    return NextResponse.json(enrichedProject, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}
