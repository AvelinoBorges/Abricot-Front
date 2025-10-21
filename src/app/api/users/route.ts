import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * GET /api/users - Busca lista de usuários
 * Extrai usuários únicos dos projetos (owners + members)
 */
export async function GET(request: NextRequest) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('abricot_token')?.value;

    if (!token) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      );
    }
    // Buscar todos os projetos
    const projectsResponse = await fetch(`${BACKEND_URL}/projects`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!projectsResponse.ok) {
      throw new Error('Erro ao buscar projetos');
    }

    const projectsData = await projectsResponse.json();
    const projects = projectsData.data?.projects || [];

    // Extrair usuários únicos (owners + members)
    const usersMap = new Map();

    projects.forEach((project: any) => {
      // Adicionar owner
      if (project.owner && project.owner.id) {
        usersMap.set(project.owner.id, {
          id: project.owner.id,
          name: project.owner.name,
          email: project.owner.email,
        });
      }

      // Adicionar members
      if (project.members && Array.isArray(project.members)) {
        project.members.forEach((member: any) => {
          if (member.user && member.user.id) {
            usersMap.set(member.user.id, {
              id: member.user.id,
              name: member.user.name,
              email: member.user.email,
            });
          }
        });
      }
    });

    // Converter Map para array
    const users = Array.from(usersMap.values());
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des utilisateurs' },
      { status: 500 }
    );
  }
}
