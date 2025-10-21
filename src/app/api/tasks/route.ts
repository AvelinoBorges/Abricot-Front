import { NextRequest, NextResponse } from 'next/server';

// URL do backend real
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * GET /api/tasks
 * Buscar todas as tasks de todos os projetos do backend
 */
export async function GET(request: NextRequest) {
  try {
    // Obtenir le token d'authentification
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('auth-token')?.value ||
                  request.cookies.get('token')?.value;

    // Preparar headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // D'abord, récupérer tous les projets
    const projectsResponse = await fetch(`${BACKEND_URL}/projects`, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });

    if (!projectsResponse.ok) {
      return NextResponse.json(
        { 
          success: false,
          message: 'Erro ao buscar projetos do backend',
          error: `Status ${projectsResponse.status}`
        },
        { status: projectsResponse.status }
      );
    }

    const projectsData = await projectsResponse.json();
    const projects = projectsData.data?.projects || projectsData.projects || projectsData;
    
    // Récupérer les tâches de chaque projet
    const allTasks: any[] = [];
    
    for (const project of projects) {
      try {
        const tasksResponse = await fetch(`${BACKEND_URL}/projects/${project.id}/tasks`, {
          method: 'GET',
          headers,
          cache: 'no-store',
        });

        if (tasksResponse.ok) {
          const tasksData = await tasksResponse.json();
          const projectTasks = tasksData.data?.tasks || tasksData.tasks || tasksData;
          
          // Ajouter les informations du projet à chaque tâche
          const tasksWithProject = projectTasks.map((task: any) => ({
            ...task,
            projectId: project.id,
            projectName: project.name,
          }));

          allTasks.push(...tasksWithProject);
        }
      } catch (error) {
        // Silently continue to next project
      }
    }

    // Estatísticas
    const stats = {
      total: allTasks.length,
      byStatus: {
        todo: allTasks.filter(t => t.status === 'TODO' || t.status === 'A_FAIRE').length,
        inProgress: allTasks.filter(t => t.status === 'IN_PROGRESS' || t.status === 'EN_COURS').length,
        done: allTasks.filter(t => t.status === 'DONE' || t.status === 'TERMINEE').length,
      },
      byPriority: {
        low: allTasks.filter(t => t.priority === 'LOW' || t.priority === 'BASSE').length,
        medium: allTasks.filter(t => t.priority === 'MEDIUM' || t.priority === 'MOYENNE').length,
        high: allTasks.filter(t => t.priority === 'HIGH' || t.priority === 'HAUTE').length,
      }
    };
    return NextResponse.json({
      success: true,
      message: `${allTasks.length} tasks encontradas`,
      data: {
        tasks: allTasks,
        stats,
        projectCount: projects.length,
      }
    });

  } catch (error) {
    return NextResponse.json(
      { 
        success: false,
        message: 'Erro ao buscar tasks',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
