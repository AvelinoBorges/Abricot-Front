'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AccountPage() {
  const { isAuthenticated, isLoading, user, updateProfile } = useAuth();
  const router = useRouter();

  // Estados para os campos do formulário
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Estados de controle
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Preencher campos quando o usuário é carregado
  useEffect(() => {
    if (user) {
      // Tentar separar nome em firstName e lastName
      if (user.firstName && user.lastName) {
        setFirstName(user.firstName);
        setLastName(user.lastName);
      } else if (user.name) {
        const nameParts = user.name.split(' ');
        setFirstName(nameParts[0] || '');
        setLastName(nameParts.slice(1).join(' ') || '');
      }
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {


      
      const updateData: any = {
        firstName,
        lastName,
        email,
      };

      // Adicionar senhas apenas se ambas fornecidas
      if (newPassword) {
        if (!currentPassword) {
          setErrorMessage('Veuillez fournir votre mot de passe actuel pour en définir un nouveau');
          setIsSubmitting(false);
          return;
        }

        updateData.currentPassword = currentPassword;
        updateData.newPassword = newPassword;
      }

      await updateProfile(updateData);
      


      
      setSuccessMessage('Profil mis à jour avec succès !');
      setCurrentPassword('');
      setNewPassword('');
      
      // Limpar mensagem de sucesso após 3 segundos
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Erreur lors de la mise à jour du profil');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return null;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
      <Header />
      
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="account-container" style={{ width: '100%', maxWidth: '1440px', margin: '0 auto', padding: '66px 100px' }}>
          
          {/* Account Card */}
          <div className="account-card" style={{ 
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '10px',
            padding: '40px 59px',
            width: '1215px',
            display: 'flex',
            flexDirection: 'column',
            gap: '41px'
          }}>
            {/* Header */}
            <div className="account-header" style={{ display: 'flex', alignSelf: 'stretch', gap: '41px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '190px' }}>
                <h1 style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 600, 
                  fontSize: '18px', 
                  lineHeight: '24.59px',
                  color: '#1F1F1F',
                  margin: 0
                }}>
                  Mon compte
                </h1>
                <p style={{ 
                  fontFamily: 'Inter', 
                  fontWeight: 400, 
                  fontSize: '16px', 
                  lineHeight: '19.36px',
                  color: '#6B7280',
                  margin: 0
                }}>
                  {user?.name}
                </p>
              </div>
            </div>

            {/* Mensagens de feedback */}
            {successMessage && (
              <div style={{
                padding: '12px 16px',
                backgroundColor: '#D1FAE5',
                border: '1px solid #10B981',
                borderRadius: '6px',
                color: '#065F46',
                fontFamily: 'Inter',
                fontSize: '14px'
              }}>
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div style={{
                padding: '12px 16px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #EF4444',
                borderRadius: '6px',
                color: '#991B1B',
                fontFamily: 'Inter',
                fontSize: '14px'
              }}>
                {errorMessage}
              </div>
            )}

            {/* Form Section */}
            <form onSubmit={handleSubmit} className="account-form" style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '40px' }}>
              <div className="account-form-fields" style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '24px' }}>
                
                {/* Prénom Input */}
                <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '7px' }}>
                  <label style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '14px', 
                    lineHeight: '16.94px',
                    color: '#000000'
                  }}>
                    Prénom
                  </label>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    gap: '10px',
                    padding: '19px 17px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px'
                  }}>
                    <input 
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '12px', 
                        lineHeight: '14.52px',
                        color: '#1F1F1F',
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </div>
                </div>

                {/* Nom Input */}
                <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '7px' }}>
                  <label style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '14px', 
                    lineHeight: '16.94px',
                    color: '#000000'
                  }}>
                    Nom
                  </label>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    gap: '10px',
                    padding: '19px 17px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px'
                  }}>
                    <input 
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '12px', 
                        lineHeight: '14.52px',
                        color: '#1F1F1F',
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '7px' }}>
                  <label style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '14px', 
                    lineHeight: '16.94px',
                    color: '#000000'
                  }}>
                    Email
                  </label>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    gap: '10px',
                    padding: '19px 17px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px'
                  }}>
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '12px', 
                        lineHeight: '14.52px',
                        color: '#1F1F1F',
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </div>
                </div>

                {/* Mot de passe actuel Input */}
                <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '7px' }}>
                  <label style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '14px', 
                    lineHeight: '16.94px',
                    color: '#000000'
                  }}>
                    Mot de passe actuel
                  </label>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    gap: '10px',
                    padding: '19px 17px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px'
                  }}>
                    <input 
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="●●●●●●●●●●●"
                      style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '12px', 
                        lineHeight: '14.52px',
                        color: '#1F1F1F',
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </div>
                </div>

                {/* Nouveau mot de passe Input */}
                <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'stretch', gap: '7px' }}>
                  <label style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '14px', 
                    lineHeight: '16.94px',
                    color: '#000000'
                  }}>
                    Nouveau mot de passe
                  </label>
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    gap: '10px',
                    padding: '19px 17px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px'
                  }}>
                    <input 
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="●●●●●●●●●●●"
                      style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '12px', 
                        lineHeight: '14.52px',
                        color: '#1F1F1F',
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        backgroundColor: 'transparent'
                      }}
                    />
                  </div>
                  <p style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '11px', 
                    lineHeight: '13.31px',
                    color: '#6B7280',
                    margin: 0,
                    marginTop: '-3px'
                  }}>
                    Minimum 8 caractères, une majuscule, une minuscule et un chiffre
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={isSubmitting}
                className="account-submit-btn"
                style={{ 
                  backgroundColor: isSubmitting ? '#9CA3AF' : '#1F1F1F',
                  borderRadius: '10px',
                  width: '242px',
                  height: '50px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                <span style={{ 
                  fontFamily: 'Inter', 
                  fontWeight: 400, 
                  fontSize: '16px', 
                  lineHeight: '19.36px',
                  color: '#FFFFFF'
                }}>
                  {isSubmitting ? 'Enregistrement...' : 'Modifier les informations'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
