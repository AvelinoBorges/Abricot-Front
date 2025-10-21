import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = 'http://localhost:3000';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const response = await fetch(`${BACKEND_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    // Adaptar a resposta do backend para o formato esperado pelo frontend
    // Separar nome em firstName e lastName
    const nameParts = data.data.user.name.split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    const adaptedResponse = {
      token: data.data.token,
      user: {
        id: data.data.user.id,
        name: data.data.user.name,
        firstName: firstName,
        lastName: lastName,
        email: data.data.user.email,
        role: 'admin', // Assumindo role admin por padrão
        avatar: undefined,
        createdAt: data.data.user.createdAt,
        lastLogin: new Date().toISOString()
      },
      refreshToken: undefined
    };
    // Criar resposta com cookies definidos no servidor
    const responseWithCookies = NextResponse.json(adaptedResponse);
    
    // Definir cookies de autenticação
    const maxAge = 7 * 24 * 60 * 60; // 7 dias
    
    // Cookie principal usado pela aplicação
    responseWithCookies.cookies.set('abricot_token', data.data.token, {
      maxAge: maxAge,
      path: '/',
      httpOnly: false, // Permitir acesso via JavaScript para o Axios
      secure: false, // Para desenvolvimento local (usar true em produção)
      sameSite: 'lax'
    });
    
    // Cookie alternativo para compatibilidade
    responseWithCookies.cookies.set('auth-token', data.data.token, {
      maxAge: maxAge,
      path: '/',
      httpOnly: false,
      secure: false,
      sameSite: 'lax'
    });
    
    responseWithCookies.cookies.set('user-role', 'admin', {
      maxAge: maxAge,
      path: '/',
      httpOnly: false,
      secure: false,
      sameSite: 'lax'
    });

    return responseWithCookies;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
