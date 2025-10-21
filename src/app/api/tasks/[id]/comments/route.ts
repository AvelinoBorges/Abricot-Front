import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000';

/**
 * POST /api/tasks/:id/comments?projectId=xxx
 * Adicionar um comentário a uma tarefa
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const taskId = params.id;
    const body = await request.json();
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'projectId é obrigatório' },
        { status: 400 }
      );
    }

    // Buscar token do cookie
    const cookieStore = cookies();
    const token = cookieStore.get('abricot_token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Não autenticado' },
        { status: 401 }
      );
    }

    // Fazer requisição ao backend com projectId na URL
    const backendUrl = `${BACKEND_URL}/projects/${projectId}/tasks/${taskId}/comments`;

    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: data.message || 'Erro ao adicionar comentário' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/tasks/:id/comments?projectId=xxx
 * Buscar comentários de uma tarefa
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const taskId = params.id;
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'projectId é obrigatório' },
        { status: 400 }
      );
    }

    // Buscar token do cookie
    const cookieStore = cookies();
    const token = cookieStore.get('abricot_token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Não autenticado' },
        { status: 401 }
      );
    }

    // Fazer requisição ao backend com projectId na URL
    const backendUrl = `${BACKEND_URL}/projects/${projectId}/tasks/${taskId}/comments`;

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: data.message || 'Erro ao buscar comentários' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
