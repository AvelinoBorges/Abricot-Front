import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = 'http://localhost:3000';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader) {
      return NextResponse.json(
        { success: false, message: 'Token não fornecido' },
        { status: 401 }
      );
    }

    const response = await fetch(`${BACKEND_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    // Adaptar resposta para incluir firstName e lastName
    if (data.data && data.data.user) {
      const nameParts = data.data.user.name.split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      const adaptedUser = {
        id: data.data.user.id,
        name: data.data.user.name,
        firstName: firstName,
        lastName: lastName,
        email: data.data.user.email,
        role: 'admin',
        avatar: undefined,
        createdAt: data.data.user.createdAt,
        lastLogin: new Date().toISOString()
      };

      return NextResponse.json(adaptedUser);
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
