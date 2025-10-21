import { NextRequest, NextResponse } from 'next/server';

// URL do backend real
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// GET /api/projects/[id]/tasks - Obter tarefas de um projeto específico
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const projectId = params.id;
    
    // Obter token de autenticação
    const authHeader = request.headers.get('authorization');
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('token')?.value ||
                  request.cookies.get('auth_token')?.value;

    // Preparar headers para o backend
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (authHeader) {
      headers['Authorization'] = authHeader;
    } else if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Buscar tarefas do projeto no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}/tasks`, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao buscar tarefas' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao buscar tarefas do projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao buscar tarefas do projeto:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

// POST /api/projects/[id]/tasks - Criar uma nova tarefa no projeto
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const projectId = params.id;
    const body = await request.json();
    
    // Obter token de autenticação
    const authHeader = request.headers.get('authorization');
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('token')?.value ||
                  request.cookies.get('auth_token')?.value;

    // Preparar headers para o backend
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (authHeader) {
      headers['Authorization'] = authHeader;
    } else if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Criar tarefa no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}/tasks`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao criar tarefa' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao criar tarefa no projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar tarefa:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}
