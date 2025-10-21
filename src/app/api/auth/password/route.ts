import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = 'http://localhost:3000';

// PUT - Atualizar senha do usuário
export async function PUT(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Token não fornecido' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { currentPassword, newPassword } = body;
    // Validar campos obrigatórios
    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { message: 'Senha atual e nova senha são obrigatórias' },
        { status: 400 }
      );
    }

    // Validar senha conforme requisitos do backend
    if (newPassword.length < 8) {
      return NextResponse.json(
        { message: 'Le nouveau mot de passe doit contenir au moins 8 caractères, une lettre majuscule, une lettre minuscule et un chiffre' },
        { status: 400 }
      );
    }
    
    if (!/[A-Z]/.test(newPassword)) {
      return NextResponse.json(
        { message: 'Le mot de passe doit contenir au moins une lettre majuscule' },
        { status: 400 }
      );
    }
    
    if (!/[a-z]/.test(newPassword)) {
      return NextResponse.json(
        { message: 'Le mot de passe doit contenir au moins une lettre minuscule' },
        { status: 400 }
      );
    }
    
    if (!/[0-9]/.test(newPassword)) {
      return NextResponse.json(
        { message: 'Le mot de passe doit contenir au moins un chiffre' },
        { status: 400 }
      );
    }

    // Preparar payload para backend
    const payload = {
      currentPassword: currentPassword.trim(),
      newPassword: newPassword.trim()
    };

    // Enviar para backend
    const response = await fetch(`${BACKEND_URL}/auth/password`, {
      method: 'PUT',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json();

    if (!response.ok) {
      
      // Se houver erros de validação detalhados
      if (data.data?.errors) {
        data.data.errors.forEach((err: any, index: number) => {
        });
      }

      return NextResponse.json(data, { status: response.status });
    }
    return NextResponse.json(data);
    
  } catch (error) {
    return NextResponse.json(
      { message: 'Erro ao atualizar senha' },
      { status: 500 }
    );
  }
}
