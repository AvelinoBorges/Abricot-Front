/**
 * Page de connexion - Design exact du Figma
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { useFormValidation, commonValidationRules } from '@/hooks/useFormValidation';
import { LoginCredentials } from '@/types/auth';

function LoginPageContent() {
  const router = useRouter();
  const { login, error: authError, isLoading, clearError, isAuthenticated } = useAuth();
  
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: '',
    rememberMe: false,
  });

  // Vérifier si l'utilisateur est déjà authentifié
  useEffect(() => {
    if (isAuthenticated) {

      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const { errors, validate, validateAll, clearError: clearFieldError } = useFormValidation({
    email: commonValidationRules.email,
    password: { required: true },
  });

  const handleInputChange = (name: keyof LoginCredentials, value: string | boolean) => {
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

      await login(formData);

      
      // Redirection en utilisant le router
      router.push('/dashboard');
    } catch (error) {
      // L'erreur est gérée par le contexte d'authentification
    }
  };

  return (
    <div 
      className="auth-page min-h-screen w-full flex items-center justify-start bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: "url('/images/backgrounds/login-bg.jpg')",
        overflow: 'hidden',
        height: '100vh',
        width: '100vw'
      }}
    >
      {/* Frame 1 - Container principal (Figma: 18:953) */}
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
          backgroundColor: '#F9FAFB',  // Neutral/Grey 50
          overflowY: 'auto',
          overflowX: 'hidden'
        }}
      >
        {/* Logo (Figma: 18:954) */}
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

        {/* Frame 7 - Formulaire Container (Figma: 18:955) */}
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
          {/* Titre "Connexion" (Figma: 18:956) */}
          <h1 
            style={{
              alignSelf: 'stretch',
              fontFamily: 'Manrope',
              fontWeight: 700,
              fontSize: '40px',
              lineHeight: '1.366em',
              textAlign: 'center',
              color: '#D3590B',  // Brand/Dark orange
              margin: 0
            }}
          >
            Connexion
          </h1>

          {/* Frame 6 - Formulaire et liens (Figma: 18:957) */}
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              alignSelf: 'stretch',
              gap: '18px'
            }}
          >
            {/* Frame 5 - Formulaire (Figma: 18:958) */}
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
              {/* Frame 4 - Inputs container (Figma: 18:959) */}
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignSelf: 'stretch',
                  gap: '20px'
                }}
              >
                {/* Input Email (Figma: 18:960) */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'stretch',
                    gap: '7px'
                  }}
                >
                  {/* Label */}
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
                  
                  {/* Frame 2 - Input container */}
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

                {/* Input Mot de passe (Figma: 18:961) */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'stretch',
                    gap: '7px'
                  }}
                >
                  {/* Label */}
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
                  
                  {/* Frame 2 - Input container */}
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
                </div>
              </div>

              {/* Button "Se connecter" (Figma: 18:962) */}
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
                  backgroundColor: isLoading ? '#9CA3AF' : '#1F1F1F',  // Neutral/Grey 800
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
                    color: '#FFFFFF'  // Neutral/White
                  }}
                >
                  {isLoading ? 'Connexion...' : 'Se connecter'}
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

            {/* Link "Mot de passe oublié?" (Figma: 18:963) */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <Link 
                href="/auth/forgot-password"
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '1.21em',
                  color: '#D3590B',  // Brand/Dark orange
                  textDecoration: 'none'
                }}
              >
                Mot de passe oublié?
              </Link>
            </div>
          </div>
        </div>

        {/* Frame 8 - "Pas encore de compte?" (Figma: 18:964) */}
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
          {/* Text "Pas encore de compte ?" (Figma: 18:965) */}
          <span 
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '1.21em',
              color: '#000000'
            }}
          >
            Pas encore de compte ?
          </span>
          
          {/* Link "Créer un compte" (Figma: 18:966) */}
          <Link 
            href="/auth/register"
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '1.21em',
              color: '#D3590B',  // Brand/Dark orange
              textDecoration: 'none'
            }}
          >
            Créer un compte
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <LoginPageContent />;
}
