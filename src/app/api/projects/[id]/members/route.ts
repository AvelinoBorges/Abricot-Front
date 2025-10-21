import { NextRequest, NextResponse } from 'next/server';

// URL do backend real
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// GET /api/projects/[id]/members - Obter membros do projeto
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

    // Buscar membros no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}/members`, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao buscar membros' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao buscar membros do projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao buscar membros:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

// POST /api/projects/[id]/members - Adicionar membro ao projeto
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

    // Adicionar membro no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}/members`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao adicionar membro' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao adicionar membro ao projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Erro ao adicionar membro:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

// DELETE /api/projects/[id]/members - Remover membro do projeto
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const projectId = params.id;
    const { searchParams } = new URL(request.url);
    const memberId = searchParams.get('memberId') || searchParams.get('userId');
    
    if (!memberId) {
      return NextResponse.json(
        { error: 'ID do membro é obrigatório' },
        { status: 400 }
      );
    }
    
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

    // Remover membro no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}/members/${memberId}`, {
      method: 'DELETE',
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao remover membro' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao remover membro do projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao remover membro:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}
