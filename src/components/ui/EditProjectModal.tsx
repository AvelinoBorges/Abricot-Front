'use client';

import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { userService, User } from '@/services/users';
import { projectService } from '@/services/projects';

interface EditProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId?: string; // ID du projet pour gérer les contributeurs
  onSubmit?: (data: { title: string; description: string; contributors: string[] }) => void;
  initialData?: {
    title: string;
    description: string;
    contributors?: string[];
  };
}

export default function EditProjectModal({ isOpen, onClose, projectId, onSubmit, initialData }: EditProjectModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [contributors, setContributors] = useState<string[]>([]); // IDs des contributeurs
  const [initialContributors, setInitialContributors] = useState<string[]>([]); // Pour la comparaison
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // États pour les utilisateurs disponibles
  const [availableUsers, setAvailableUsers] = useState<User[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);

  // Mettre à jour les champs quand initialData change
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      const contributorIds = initialData.contributors || [];
      setContributors(contributorIds);
      setInitialContributors(contributorIds); // Sauvegarder l'état initial
    }
  }, [initialData]);

  // Vérifier s'il y a eu des modifications
  useEffect(() => {
    if (initialData) {
      const titleChanged = title !== (initialData.title || '');
      const descriptionChanged = description !== (initialData.description || '');
      
      // Comparer les contributeurs (trier pour une comparaison cohérente)
      const currentSorted = [...contributors].sort().join(',');
      const initialSorted = [...initialContributors].sort().join(',');
      const contributorsChanged = currentSorted !== initialSorted;
      
      setHasChanges(titleChanged || descriptionChanged || contributorsChanged);
    }
  }, [title, description, contributors, initialData, initialContributors]);

  // Récupérer les utilisateurs disponibles quand le modal s'ouvre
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
        })
        .finally(() => {
          setIsLoadingUsers(false);
        });
    }
  }, [isOpen, availableUsers.length, usersError]);

  // Basculer l'utilisateur comme contributeur
  const toggleContributor = (userId: string) => {
    setContributors(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId);
      } else {
        return [...prev, userId];
      }
    });
  };

  // Obtenir les noms des utilisateurs sélectionnés
  const getSelectedUserNames = () => {
    return contributors
      .map(id => availableUsers.find(u => u.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  // Valider que les champs obligatoires sont remplis
  const isFormValid = title.trim() !== '' && description.trim() !== '' && hasChanges;

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting || !projectId) return;

    try {
      setIsSubmitting(true);
      setError(null);



      // 1. Gérer les contributeurs d'abord (ajouter/supprimer)
      const currentSorted = [...contributors].sort();
      const initialSorted = [...initialContributors].sort();
      
      if (currentSorted.join(',') !== initialSorted.join(',')) {

        
        // Trouver les contributeurs ajoutés et supprimés
        const added = contributors.filter(id => !initialContributors.includes(id));
        const removed = initialContributors.filter(id => !contributors.includes(id));
        



        // Ajouter les nouveaux contributeurs
        for (const userId of added) {
          const user = availableUsers.find(u => u.id === userId);
          if (user) {
            try {
              await projectService.addProjectMember(projectId, user.email, 'CONTRIBUTOR');

            } catch (error: any) {
            }
          }
        }

        // Supprimer les contributeurs
        for (const userId of removed) {
          const user = availableUsers.find(u => u.id === userId);
          if (user) {
            try {
              await projectService.removeProjectMember(projectId, userId);

            } catch (error: any) {
            }
          }
        }


      }

      // 2. Atualizar dados do projeto (título e descrição)
      if (onSubmit) {
        await onSubmit({ title, description, contributors });
      }



      // Fechar modal e resetar estado
      handleClose();
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la mise à jour du projet');
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsDropdownOpen(false);
    setError(null);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div
        className="edit-project-modal"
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
            Modifier un projet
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
              <div
                style={{
                  width: '100%',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  boxSizing: 'border-box'
                }}
              >
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Input"
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: '#6B7280',
                    backgroundColor: 'transparent',
                    padding: 0
                  }}
                />
              </div>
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
              <div
                style={{
                  width: '100%',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  boxSizing: 'border-box'
                }}
              >
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Input"
                  rows={3}
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: '#6B7280',
                    backgroundColor: 'transparent',
                    resize: 'vertical',
                    padding: 0
                  }}
                />
              </div>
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

              {/* Dropdown de usuários */}
              {isDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '4px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    maxHeight: '240px',
                    overflowY: 'auto',
                    zIndex: 1000
                  }}
                >
                  {isLoadingUsers ? (
                    <div style={{ padding: '16px', textAlign: 'center', color: '#6B7280', fontSize: '12px' }}>
                      Chargement des utilisateurs...
                    </div>
                  ) : usersError ? (
                    <div style={{ padding: '16px', textAlign: 'center', color: '#EF4444', fontSize: '12px' }}>
                      {usersError}
                    </div>
                  ) : availableUsers.length === 0 ? (
                    <div style={{ padding: '16px', textAlign: 'center', color: '#6B7280', fontSize: '12px' }}>
                      Aucun utilisateur disponible
                    </div>
                  ) : (
                    availableUsers.map(user => (
                      <div
                        key={user.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleContributor(user.id);
                        }}
                        style={{
                          padding: '12px 16px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          backgroundColor: contributors.includes(user.id) ? '#F3F4F6' : '#FFFFFF',
                          borderBottom: '1px solid #F3F4F6',
                          transition: 'background-color 0.15s'
                        }}
                        onMouseEnter={(e) => {
                          if (!contributors.includes(user.id)) {
                            e.currentTarget.style.backgroundColor = '#F9FAFB';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!contributors.includes(user.id)) {
                            e.currentTarget.style.backgroundColor = '#FFFFFF';
                          }
                        }}
                      >
                        {/* Checkbox */}
                        <div
                          style={{
                            width: '16px',
                            height: '16px',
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
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>

                        {/* User Info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              fontFamily: 'Inter',
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#1F1F1F',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            {user.name}
                          </div>
                          <div
                            style={{
                              fontFamily: 'Inter',
                              fontSize: '11px',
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
                    ))
                  )}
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
              border: '1px solid #EF4444',
              borderRadius: '4px',
              marginTop: '-32px'
            }}
          >
            <span
              style={{
                fontFamily: 'Inter',
                fontSize: '14px',
                color: '#DC2626'
              }}
            >
              {error}
            </span>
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
            {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
          </span>
        </button>
      </div>
    </Modal>
  );
}
