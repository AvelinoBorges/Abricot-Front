/**
 * Page d'inscription - Design exact du Figma (même que login)
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { useFormValidation, commonValidationRules } from '@/hooks/useFormValidation';
import { RegisterData } from '@/types/auth';

function RegisterPageContent() {
  const router = useRouter();
  const { register, error: authError, isLoading, clearError, isAuthenticated } = useAuth();
  
  const [formData, setFormData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'developer',
    agreeToTerms: false,
  });

  // Vérifier si l'utilisateur est déjà authentifié
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const { errors, validate, validateAll, clearError: clearFieldError } = useFormValidation({
    name: { required: true },
    email: commonValidationRules.email,
    password: commonValidationRules.password,
  });

  const handleInputChange = (name: keyof RegisterData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Effacer l'erreur du champ quand l'utilisateur commence à taper
    if (errors[name]) {
      clearFieldError(name);
    }
    
    // Effacer l'erreur d'authentification quand l'utilisateur commence à taper
    if (authError) {
      clearError();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Valider le formulaire
    if (!validateAll(formData)) {
      return;
    }

    try {
      await register(formData);
      router.push('/dashboard');
    } catch (error) {
      // L'erreur est gérée par le contexte d'authentification
    }
  };

  return (
    <div 
      className="auth-page min-h-screen w-full flex items-center justify-start bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: "url('/images/backgrounds/signin-bg.png')",
        overflow: 'hidden',
        height: '100vh',
        width: '100vw'
      }}
    >
      {/* Frame 1 - Container principal */}
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '100px',
          padding: '45px 140px',
          width: '562px',
          height: '100vh',
          backgroundColor: '#F9FAFB',
          overflowY: 'auto',
          overflowX: 'hidden'
        }}
      >
        {/* Logo */}
        <div 
          style={{
            width: '252.57px',
            height: '32.17px'
          }}
        >
          <Image
            src="/images/logo.svg"
            alt="Abricot Logo"
            width={253}
            height={32}
            style={{ objectFit: 'contain' }}
          />
        </div>

        {/* Frame 7 - Formulaire Container */}
        <div 
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            alignSelf: 'stretch',
            gap: '24px',
            flex: 1,
            justifyContent: 'center'
          }}
        >
          {/* Titre "Inscription" */}
          <h1 
            style={{
              alignSelf: 'stretch',
              fontFamily: 'Manrope',
              fontWeight: 700,
              fontSize: '40px',
              lineHeight: '1.366em',
              textAlign: 'center',
              color: '#D3590B',
              margin: 0
            }}
          >
            Inscription
          </h1>

          {/* Frame 6 - Formulaire et liens */}
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              alignSelf: 'stretch',
              gap: '18px'
            }}
          >
            {/* Frame 5 - Formulaire */}
            <form 
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                alignSelf: 'stretch',
                gap: '22px'
              }}
            >
              {/* Frame 4 - Inputs container */}
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignSelf: 'stretch',
                  gap: '20px'
                }}
              >
                {/* Input Nome */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'stretch',
                    gap: '7px'
                  }}
                >
                  <label 
                    style={{
                      alignSelf: 'stretch',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '1.21em',
                      color: '#000000'
                    }}
                  >
                    Nom complet
                  </label>
                  
                  <div 
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      alignSelf: 'stretch',
                      gap: '10px',
                      padding: '19px 17px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '4px'
                    }}
                  >
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '16px',
                        backgroundColor: 'transparent'
                      }}
                      placeholder=""
                      required
                    />
                  </div>
                  {errors.name && (
                    <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.name}</span>
                  )}
                </div>

                {/* Input Email */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'stretch',
                    gap: '7px'
                  }}
                >
                  <label 
                    style={{
                      alignSelf: 'stretch',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '1.21em',
                      color: '#000000'
                    }}
                  >
                    Email
                  </label>
                  
                  <div 
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      alignSelf: 'stretch',
                      gap: '10px',
                      padding: '19px 17px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '4px'
                    }}
                  >
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '16px',
                        backgroundColor: 'transparent'
                      }}
                      placeholder=""
                      required
                    />
                  </div>
                  {errors.email && (
                    <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.email}</span>
                  )}
                </div>

                {/* Input Mot de passe */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'stretch',
                    gap: '7px'
                  }}
                >
                  <label 
                    style={{
                      alignSelf: 'stretch',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '1.21em',
                      color: '#000000'
                    }}
                  >
                    Mot de passe
                  </label>
                  
                  <div 
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      alignSelf: 'stretch',
                      gap: '10px',
                      padding: '19px 17px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '4px'
                    }}
                  >
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '16px',
                        backgroundColor: 'transparent'
                      }}
                      placeholder=""
                      required
                    />
                  </div>
                  {errors.password && (
                    <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.password}</span>
                  )}
                  {!errors.password && (
                    <span style={{ 
                      color: '#6B7280', 
                      fontSize: '11px',
                      fontFamily: 'Inter',
                    }}>
                      Minimum 8 caractères, 1 majuscule, 1 minuscule et 1 chiffre
                    </span>
                  )}
                </div>
              </div>

              {/* Button "S'inscrire" */}
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '13px 74px',
                  height: '50px',
                  backgroundColor: isLoading ? '#9CA3AF' : '#1F1F1F',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.backgroundColor = '#000000';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.backgroundColor = '#1F1F1F';
                  }
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '1.21em',
                    textAlign: 'center',
                    color: '#FFFFFF'
                  }}
                >
                  {isLoading ? 'Inscription...' : 'S\'inscrire'}
                </span>
              </button>

              {/* Erreur d'authentification */}
              {authError && (
                <div 
                  style={{
                    padding: '12px',
                    backgroundColor: '#FEE2E2',
                    border: '1px solid #EF4444',
                    borderRadius: '4px',
                    alignSelf: 'stretch'
                  }}
                >
                  <span style={{ color: '#DC2626', fontSize: '14px' }}>
                    {authError}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Frame 8 - "Déjà un compte?" */}
        <div 
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'stretch',
            gap: '10px',
            flexShrink: 0
          }}
        >
          <span 
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '1.21em',
              color: '#000000'
            }}
          >
            Déjà un compte ?
          </span>
          
          <Link 
            href="/auth/login"
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '1.21em',
              color: '#D3590B',
              textDecoration: 'none'
            }}
          >
            Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return <RegisterPageContent />;
}
