import { NextRequest, NextResponse } from 'next/server';

// URL do backend real
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// GET /api/projects/[id] - Obter detalhes de um projeto específico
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

    // Buscar projeto no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}`, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao buscar projeto' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao buscar projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const project = data.data?.project || data.project || data;
    
    return NextResponse.json(project);
  } catch (error) {
    console.error('Erro ao buscar projeto:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

// PUT /api/projects/[id] - Atualizar um projeto
export async function PUT(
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

    // Atualizar projeto no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao atualizar projeto' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao atualizar projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao atualizar projeto:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

// PATCH /api/projects/[id] - Atualizar parcialmente um projeto
export async function PATCH(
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

    // Atualização parcial no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao atualizar projeto' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao atualizar projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao atualizar projeto:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}

// DELETE /api/projects/[id] - Deletar um projeto
export async function DELETE(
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

    // Deletar projeto no backend real
    const response = await fetch(`${BACKEND_URL}/projects/${projectId}`, {
      method: 'DELETE',
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao deletar projeto' }));
      return NextResponse.json(
        { message: error.message || 'Erro ao deletar projeto' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao deletar projeto:', error);
    return NextResponse.json(
      { error: 'Erro ao conectar com o servidor backend' },
      { status: 500 }
    );
  }
}
