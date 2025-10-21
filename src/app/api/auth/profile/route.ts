import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = 'http://localhost:3000';

// GET - Obter perfil do usuário
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Token não fornecido' },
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
      { message: 'Erro ao buscar perfil' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar perfil do usuário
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
    const { firstName, lastName, email, currentPassword, newPassword } = body;
    // Validar que pelo menos um campo está sendo atualizado
    if (!email && !firstName && !lastName && !newPassword) {
      return NextResponse.json(
        { message: 'Pelo menos um campo deve ser fornecido para atualização' },
        { status: 400 }
      );
    }

    // Montar nome completo a partir de firstName e lastName (se fornecidos)
    const fullName = firstName && lastName ? `${firstName} ${lastName}`.trim() : undefined;

    // Validar senha se fornecida
    if (newPassword) {
      // Validação completa conforme backend
      if (newPassword.length < 8) {
        return NextResponse.json(
          { message: 'Le nouveau mot de passe doit contenir au moins 8 caractères' },
          { status: 400 }
        );
      }
      
      // Verificar maiúscula
      if (!/[A-Z]/.test(newPassword)) {
        return NextResponse.json(
          { message: 'Le mot de passe doit contenir au moins une lettre majuscule' },
          { status: 400 }
        );
      }
      
      // Verificar minúscula
      if (!/[a-z]/.test(newPassword)) {
        return NextResponse.json(
          { message: 'Le mot de passe doit contenir au moins une lettre minuscule' },
          { status: 400 }
        );
      }
      
      // Verificar número
      if (!/[0-9]/.test(newPassword)) {
        return NextResponse.json(
          { message: 'Le mot de passe doit contenir au moins un chiffre' },
          { status: 400 }
        );
      }
      
      if (!currentPassword) {
        return NextResponse.json(
          { message: 'Le mot de passe actuel est requis pour définir un nouveau mot de passe' },
          { status: 400 }
        );
      }
    }

    // 1. Atualizar senha se fornecida (primeiro passo)
    if (newPassword && currentPassword) {
      // Limpar espaços em branco
      const cleanCurrentPassword = currentPassword.trim();
      const cleanNewPassword = newPassword.trim();

      const passwordPayload = {
        currentPassword: cleanCurrentPassword,
        newPassword: cleanNewPassword,
      };

      const passwordResponse = await fetch(`${BACKEND_URL}/auth/password`, {
        method: 'PUT',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(passwordPayload),
      });
      if (!passwordResponse.ok) {
        const passwordError = await passwordResponse.json().catch(() => ({}));
        // Se houver erros de validação, exibir detalhes
        if (passwordError.data?.errors) {
          passwordError.data.errors.forEach((err: any, index: number) => {
          });
        }
        
        return NextResponse.json(
          { 
            message: passwordError.message || passwordError.error || 'Erreur lors de la mise à jour du mot de passe',
            details: passwordError
          },
          { status: passwordResponse.status }
        );
      }

      const passwordResult = await passwordResponse.json();
    }

    // 2. Atualizar perfil (email e/ou nome via /auth/profile)
    let updatedUserData = null;
    
    // Montar payload apenas com campos fornecidos
    const profileChanges: any = {};
    if (email) profileChanges.email = email;
    if (fullName) profileChanges.name = fullName;

    // Se há mudanças no perfil, enviar
    if (Object.keys(profileChanges).length > 0) {
      const profileResponse = await fetch(`${BACKEND_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileChanges),
      });

      if (!profileResponse.ok) {
        const profileError = await profileResponse.json().catch(() => ({}));
        return NextResponse.json(
          { message: profileError.message || 'Erreur lors de la mise à jour du profil' },
          { status: profileResponse.status }
        );
      }

      const profileData = await profileResponse.json();
      updatedUserData = profileData.data?.user || profileData;
    } else if (!newPassword) {
      // Se não há mudanças no perfil nem na senha, retornar erro
      return NextResponse.json(
        { message: 'Aucune modification à effectuer' },
        { status: 400 }
      );
    }

    // 3. Preparar resposta - Se não atualizou perfil, usar dados fornecidos
    if (!updatedUserData) {
      updatedUserData = {
        id: 'temp-id', // Será substituído pelo frontend
        name: fullName || 'User',
        email: email || 'user@email.com',
        role: 'admin',
        createdAt: new Date().toISOString()
      };
    }

    // Adaptar resposta para o formato esperado pelo frontend
    const nameParts = updatedUserData.name.split(' ');
    const finalFirstName = firstName || nameParts[0] || '';
    const finalLastName = lastName || nameParts.slice(1).join(' ') || '';

    const updatedUser = {
      id: updatedUserData.id,
      name: updatedUserData.name,
      firstName: finalFirstName,
      lastName: finalLastName,
      email: updatedUserData.email,
      role: updatedUserData.role || 'admin',
      avatar: updatedUserData.avatar || undefined,
      createdAt: updatedUserData.createdAt,
      lastLogin: new Date().toISOString()
    };
    return NextResponse.json({
      message: 'Profil mis à jour avec succès',
      user: updatedUser,
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Erreur lors de la mise à jour du profil' },
      { status: 500 }
    );
  }
}
