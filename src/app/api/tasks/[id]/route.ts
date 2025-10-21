import { NextRequest, NextResponse } from 'next/server';

// URL do backend real
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * GET /api/tasks/[id]
 * Buscar uma task específica
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Obter projectId do query parameter
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    // Obter token de autenticação
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('auth-token')?.value ||
                  request.cookies.get('token')?.value;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Se temos projectId, usar a rota do projeto
    const backendUrl = projectId
      ? `${BACKEND_URL}/projects/${projectId}/tasks/${params.id}`
      : `${BACKEND_URL}/tasks/${params.id}`;

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || 'Erro ao buscar task' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Erro interno ao buscar task' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/tasks/[id]
 * Atualizar uma task
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Obter token de autenticação
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('auth-token')?.value ||
                  request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Token de autenticação não encontrado' },
        { status: 401 }
      );
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };

    // Preparar dados para o backend - remover campos que não devem ser enviados
    const projectId = body.projectId;
    const updateData: any = {};
    
    if (body.title !== undefined) updateData.title = body.title;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.dueDate !== undefined) {
      // Garantir formato ISO completo
      let dueDateISO = body.dueDate;
      if (body.dueDate && !body.dueDate.includes('T')) {
        dueDateISO = `${body.dueDate}T12:00:00.000Z`;
      }
      updateData.dueDate = dueDateISO;
    }
    if (body.status !== undefined) updateData.status = body.status;
    if (body.priority !== undefined) updateData.priority = body.priority;
    else updateData.priority = 'MEDIUM'; // Priority padrão se não fornecido
    if (body.assigneeIds !== undefined) updateData.assigneeIds = body.assigneeIds;

    // Tentar múltiplas rotas do backend
    let response;
    let data;
    
    // Se temos projectId, usar a rota do projeto
    if (projectId) {
      response = await fetch(`${BACKEND_URL}/projects/${projectId}/tasks/${params.id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updateData),
      });
    } else {
      // Tentar rota direta
      response = await fetch(`${BACKEND_URL}/tasks/${params.id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updateData),
      });
    }
    
    data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || 'Erro ao atualizar task', details: data.data || data.error },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Erro interno ao atualizar task' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/tasks/[id]
 * Atualizar parcialmente uma task (alternativa ao PUT)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Obter token de autenticação
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('auth-token')?.value ||
                  request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Token de autenticação não encontrado' },
        { status: 401 }
      );
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };

    // Tentar PATCH primeiro, se não funcionar, usar PUT
    let response = await fetch(`${BACKEND_URL}/tasks/${params.id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(body),
    });

    // Se PATCH não for suportado, tentar PUT
    if (response.status === 405) {
      response = await fetch(`${BACKEND_URL}/tasks/${params.id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(body),
      });
    }

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || 'Erro ao atualizar task' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Erro interno ao atualizar task' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/tasks/[id]
 * Deletar uma task
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Obter projectId do query parameter se fornecido
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    // Obter token de autenticação
    const token = request.cookies.get('abricot_token')?.value ||
                  request.cookies.get('auth-token')?.value ||
                  request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Token de autenticação não encontrado' },
        { status: 401 }
      );
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };

    let response;
    let data;

    // Se temos projectId, usar a rota do projeto
    if (projectId) {
      response = await fetch(`${BACKEND_URL}/projects/${projectId}/tasks/${params.id}`, {
        method: 'DELETE',
        headers,
      });
    } else {
      // Tentar rota direta primeiro
      response = await fetch(`${BACKEND_URL}/tasks/${params.id}`, {
        method: 'DELETE',
        headers,
      });
    }

    if (!response.ok) {
      data = await response.json();
      return NextResponse.json(
        { success: false, message: data.message || 'Erro ao deletar task' },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, message: 'Task deletada com sucesso' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Erro interno ao deletar task' },
      { status: 500 }
    );
  }
}
