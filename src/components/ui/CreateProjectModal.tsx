'use client';

import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { projectService } from '@/services/projects';
import { userService, User } from '@/services/users';
import { CreateProjectData } from '@/types/project';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: () => void;
}

export default function CreateProjectModal({ isOpen, onClose, onSubmit }: CreateProjectModalProps) {
  const [availableUsers, setAvailableUsers] = useState<User[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [contributors, setContributors] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleContributor = (userId: string) => {
    if (contributors.includes(userId)) {
      const newContributors = contributors.filter(id => id !== userId);
      setContributors(newContributors);


    } else {
      const newContributors = [...contributors, userId];
      setContributors(newContributors);


    }
  };

  const getSelectedUserNames = () => {
    return contributors
      .map(id => availableUsers.find(u => u.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  // Buscar usuários quando o modal abrir
  useEffect(() => {
    if (isOpen && availableUsers.length === 0 && !usersError) {

      setIsLoadingUsers(true);
      setUsersError(null);
      
      userService.getUsers()
        .then(users => {

          setAvailableUsers(users);
          setUsersError(null);
        })
        .catch(error => {
          const errorMessage = error?.message || 'Erreur lors du chargement des utilisateurs';
          setUsersError(errorMessage);
          // Ne bloque pas le formulaire, affiche seulement l'erreur dans le dropdown
        })
        .finally(() => {
          setIsLoadingUsers(false);
        });
    }
  }, [isOpen, availableUsers.length, usersError]);

  // Valider que les champs obligatoires sont remplis
  const isFormValid = title.trim() !== '' && description.trim() !== '';

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      // 1. Criar projeto
      const projectData: CreateProjectData = {
        name: title.trim(),
        description: description.trim(),
      };


      const newProject = await projectService.createProject(projectData);


      // 2. Ajouter des contributeurs s'il y en a
      if (contributors.length > 0) {
        
        try {
          // Récupérer les emails des utilisateurs sélectionnés
          const selectedUsers = contributors.map(userId => 
            availableUsers.find(u => u.id === userId)
          ).filter(Boolean);


          // Ajouter chaque contributeur via email
          for (const user of selectedUsers) {
            if (user) {
              try {
                await projectService.addProjectMember(newProject.id, user.email, 'CONTRIBUTOR');
              } catch (memberError: any) {
                // Continuer à ajouter les autres même si un échoue
              }
            }
          }


        } catch (contributorsError: any) {
          // Ne bloque pas le flux - le projet a été créé avec succès
        }
      }

      // Reset form
      setTitle('');
      setDescription('');
      setContributors([]);
      
      // Call onSubmit to refresh the project list
      if (onSubmit) {
        onSubmit();
      }
      
      onClose();
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création du projet');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    // Reset form on close
    setTitle('');
    setDescription('');
    setContributors([]);
    setIsDropdownOpen(false);
    setError(null);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div
        className="create-project-modal"
        style={{
          width: '598px',
          padding: '79px 73px',
          display: 'flex',
          flexDirection: 'column',
          gap: '56px',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '37px',
            right: '39px',
            width: '14.33px',
            height: '14.33px',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Fermer"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L14 14M14 1L1 14" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            width: '100%'
          }}
        >
          {/* Title */}
          <h2
            style={{
              fontFamily: 'Manrope',
              fontWeight: 600,
              fontSize: '24px',
              lineHeight: '1.366em',
              color: '#1F1F1F',
              margin: 0
            }}
          >
            Créer un projet
          </h2>

          {/* Form Fields */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              width: '100%'
            }}
          >
            {/* Titre Field */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
                width: '100%'
              }}
            >
              <label
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '1.21em',
                  color: '#000000'
                }}
              >
                Titre*
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '1.21em',
                  color: '#000000',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#1F1F1F';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#E5E7EB';
                }}
              />
            </div>

            {/* Description Field */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
                width: '100%'
              }}
            >
              <label
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '1.21em',
                  color: '#000000'
                }}
              >
                Description*
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                style={{
                  width: '100%',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '1.21em',
                  color: '#000000',
                  outline: 'none',
                  resize: 'vertical',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#1F1F1F';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#E5E7EB';
                }}
              />
            </div>

            {/* Contributors Field */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
                width: '100%',
                position: 'relative'
              }}
            >
              <label
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '1.21em',
                  color: '#000000'
                }}
              >
                Contributeurs
              </label>
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  width: '100%',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: contributors.length > 0 ? '#000000' : '#6B7280',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {contributors.length > 0 
                    ? getSelectedUserNames() || `${contributors.length} collaborateur${contributors.length > 1 ? 's' : ''} sélectionné${contributors.length > 1 ? 's' : ''}`
                    : 'Choisir un ou plusieurs collaborateurs'}
                </span>
                <svg
                  width="16"
                  height="8"
                  viewBox="0 0 16 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s'
                  }}
                >
                  <path d="M1 1L8 7L15 1" stroke="#0F0F0F" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              {/* Dropdown Menu - Lista de Usuários */}
              {isDropdownOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '4px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    zIndex: 1000,
                    maxHeight: '240px',
                    overflowY: 'auto'
                  }}
                >
                  {/* Loading State */}
                  {isLoadingUsers && (
                    <div
                      style={{
                        padding: '20px',
                        textAlign: 'center',
                        fontFamily: 'Inter',
                        fontSize: '12px',
                        color: '#6B7280'
                      }}
                    >
                      Chargement des utilisateurs...
                    </div>
                  )}

                  {/* Error State */}
                  {!isLoadingUsers && usersError && (
                    <div
                      style={{
                        padding: '20px',
                        textAlign: 'center',
                        fontFamily: 'Inter',
                        fontSize: '12px',
                        color: '#DC2626',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        alignItems: 'center'
                      }}
                    >
                      <span>❌ {usersError}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUsersError(null);
                          setAvailableUsers([]);
                        }}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#3B82F6',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '11px',
                          cursor: 'pointer',
                          fontFamily: 'Inter'
                        }}
                      >
                        Réessayer
                      </button>
                    </div>
                  )}

                  {/* Empty State */}
                  {!isLoadingUsers && !usersError && availableUsers.length === 0 && (
                    <div
                      style={{
                        padding: '20px',
                        textAlign: 'center',
                        fontFamily: 'Inter',
                        fontSize: '12px',
                        color: '#6B7280'
                      }}
                    >
                      Aucun utilisateur disponible
                    </div>
                  )}

                  {/* Lista de usuários */}
                  {!isLoadingUsers && availableUsers.map(user => (
                    <div
                      key={user.id}
                      onClick={() => toggleContributor(user.id)}
                      style={{
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        borderBottom: '1px solid #F3F4F6',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#F9FAFB';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      {/* Checkbox */}
                      <div
                        style={{
                          width: '18px',
                          height: '18px',
                          border: `2px solid ${contributors.includes(user.id) ? '#1F1F1F' : '#D1D5DB'}`,
                          borderRadius: '3px',
                          backgroundColor: contributors.includes(user.id) ? '#1F1F1F' : '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {contributors.includes(user.id) && (
                          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                            <path d="M1 5L4.5 8.5L11 1.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>

                      {/* Avatar Circle */}
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: '#E5E7EB',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'Inter',
                          fontWeight: 600,
                          fontSize: '14px',
                          color: '#6B7280',
                          flexShrink: 0
                        }}
                      >
                        {user.name.charAt(0).toUpperCase()}
                      </div>

                      {/* User Info */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: 'Inter',
                            fontWeight: 500,
                            fontSize: '14px',
                            color: '#1F1F1F',
                            marginBottom: '2px'
                          }}
                        >
                          {user.name}
                        </div>
                        <div
                          style={{
                            fontFamily: 'Inter',
                            fontSize: '12px',
                            color: '#6B7280',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {user.email}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            style={{
              padding: '12px 16px',
              backgroundColor: '#FEE2E2',
              border: '1px solid #FCA5A5',
              borderRadius: '4px',
              marginTop: '-20px'
            }}
          >
            <p
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '14px',
                color: '#DC2626',
                margin: 0
              }}
            >
              {error}
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!isFormValid || isSubmitting}
          style={{
            width: '181px',
            height: '50px',
            padding: '13px 0',
            backgroundColor: (isFormValid && !isSubmitting) ? '#1F1F1F' : '#E5E7EB',
            borderRadius: '10px',
            border: 'none',
            cursor: (isFormValid && !isSubmitting) ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            alignSelf: 'flex-start',
            boxSizing: 'border-box'
          }}
          onMouseEnter={(e) => {
            if (isFormValid && !isSubmitting) {
              e.currentTarget.style.backgroundColor = '#000000';
            }
          }}
          onMouseLeave={(e) => {
            if (isFormValid && !isSubmitting) {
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
              color: (isFormValid && !isSubmitting) ? '#FFFFFF' : '#9CA3AF',
              textAlign: 'center'
            }}
          >
            {isSubmitting ? 'Création...' : 'Ajouter un projet'}
          </span>
        </button>
      </div>
    </Modal>
  );
}
