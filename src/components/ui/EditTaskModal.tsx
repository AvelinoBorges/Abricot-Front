'use client';

import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { taskService } from '@/services/tasks';
import { projectService } from '@/services/projects';
import { useAuth } from '@/contexts/AuthContext';

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  taskId: string;
  initialData: {
    title: string;
    description: string;
    dueDate: string;
    status: 'À faire' | 'En cours' | 'Terminée';
    assignees: string[];
  };
  onTaskUpdated?: () => void;
}

export default function EditTaskModal({ 
  isOpen, 
  onClose, 
  projectId, 
  taskId,
  initialData,
  onTaskUpdated 
}: EditTaskModalProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [assignees, setAssignees] = useState<string[]>([]);
  const [status, setStatus] = useState<'À faire' | 'En cours' | 'Terminée'>('À faire');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [projectMembers, setProjectMembers] = useState<any[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);

  // Preencher formulário com dados iniciais
  useEffect(() => {
    if (isOpen && initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setDueDate(initialData.dueDate || '');
      setStatus(initialData.status || 'À faire');
      setAssignees(initialData.assignees || []);
    }
  }, [isOpen, initialData]);

  // Récupérer uniquement les membres du projet quand le modal s'ouvre
  useEffect(() => {
    const fetchProjectMembers = async () => {
      if (!isOpen || !projectId) return;

      try {

        setLoadingMembers(true);
        
        const projectData = await projectService.getProjectById(projectId) as any;
        // Extraire les membres et le propriétaire
        const members = [];
        const addedIds = new Set(); // Éviter les doublons
        
        // Ajouter le propriétaire
        if (projectData.owner) {
          const ownerId = projectData.owner.id || projectData.ownerId;

          members.push({
            id: ownerId,
            name: projectData.owner.name || projectData.owner.email,
            email: projectData.owner.email,
            role: 'Owner'
          });
          addedIds.add(ownerId);
        }
        
        // Adicionar outros membros
        if (projectData.members && projectData.members.length > 0) {
          projectData.members.forEach((member: any) => {
            const user = member.user || member;
            const userId = user.id || member.userId;
            
            // Evitar duplicatas
            if (!addedIds.has(userId)) {
              members.push({
                id: userId,
                name: user.name || user.email,
                email: user.email,
                role: member.role || 'Member'
              });
              addedIds.add(userId);
            }
          });
        }
        

        setProjectMembers(members);
      } catch (error) {
      } finally {
        setLoadingMembers(false);
      }
    };

    fetchProjectMembers();
  }, [isOpen, projectId]);

  // Obtenir les noms des utilisateurs sélectionnés
  const getSelectedUserNames = () => {
    return assignees
      .map(id => projectMembers.find(m => m.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  const isFormValid = title.trim() !== '' && description.trim() !== '' && dueDate.trim() !== '';

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      const backendStatus = status === 'À faire' ? 'TODO' : 
                           status === 'En cours' ? 'IN_PROGRESS' : 'DONE';


      await taskService.updateTask({
        id: taskId,
        title,
        description,
        dueDate,
        status: backendStatus,
        assigneeIds: assignees,
        projectId
      });

      if (onTaskUpdated) {
        onTaskUpdated();
      }
      
      onClose();
    } catch (err: any) {
      setError(err.message || 'Erro ao atualizar tarefa');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setError(null);
    onClose();
  };

  const statusOptions = [
    { value: 'À faire', label: 'À faire', bg: '#FFE0E0', color: '#EF4444' },
    { value: 'En cours', label: 'En cours', bg: '#FFF0D7', color: '#E08D00' },
    { value: 'Terminée', label: 'Terminée', bg: '#F1FFF7', color: '#27AE60' }
  ];

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      {/* Modale modifier une tâche (Figma: 19:987) */}
      <div
        className="edit-task-modal"
        style={{
          width: '598px',
          display: 'flex',
          flexDirection: 'column',
          gap: '56px',
          padding: '79px 73px',
          backgroundColor: '#FFFFFF',
          borderRadius: '10px',
          position: 'relative'
        }}
      >
        {/* Close Button (Figma: 19:1002) */}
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

        {/* Frame 64 (Figma: 19:988) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignSelf: 'stretch',
            gap: '40px'
          }}
        >
          {/* Titre "Modifier" (Figma: 19:989) */}
          <h2
            style={{
              alignSelf: 'stretch',
              fontFamily: 'Manrope',
              fontWeight: 600,
              fontSize: '24px',
              lineHeight: '1.366em',
              color: '#1F1F1F',
              margin: 0
            }}
          >
            Modifier
          </h2>

          {/* Frame 63 - Formulário (Figma: 19:990) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignSelf: 'stretch',
              gap: '24px'
            }}
          >
            {/* Input Titre (Figma: 19:991) */}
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
                Titre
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
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder=""
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: '#6B7280',
                    backgroundColor: 'transparent'
                  }}
                />
              </div>
            </div>

            {/* Input Description (Figma: 19:992) */}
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
                Description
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
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder=""
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: '#6B7280',
                    backgroundColor: 'transparent'
                  }}
                />
              </div>
            </div>

            {/* Input Échéance (Figma: 19:993) */}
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
                Échéance
              </label>
              
              {/* Frame 2 - Input container */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  alignSelf: 'stretch',
                  gap: '10px',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  position: 'relative'
                }}
              >
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="custom-date-input-edit"
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: '#6B7280',
                    backgroundColor: 'transparent'
                  }}
                />
                {/* Ícone de calendário customizado */}
                <img
                  src="/images/icons/calendar-icon.svg"
                  alt="Calendário"
                  style={{
                    width: '15px',
                    height: '16.54px',
                    pointerEvents: 'none',
                    position: 'relative',
                    zIndex: 1
                  }}
                />
              </div>
              <style jsx>{`
                .custom-date-input-edit::-webkit-calendar-picker-indicator {
                  opacity: 0;
                  position: absolute;
                  right: 17px;
                  cursor: pointer;
                  width: 20px;
                  height: 20px;
                }
              `}</style>
            </div>

            {/* Input Assigné à (Figma: 19:994) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignSelf: 'stretch',
                gap: '7px',
                position: 'relative'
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
                Assigné à :
              </label>
              
              {/* Frame 2 - Combo box container */}
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  alignSelf: 'stretch',
                  gap: '10px',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '12px',
                    lineHeight: '1.21em',
                    color: assignees.length > 0 ? '#000000' : '#6B7280',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {assignees.length > 0 
                    ? getSelectedUserNames() || `${assignees.length} collaborateur${assignees.length > 1 ? 's' : ''} sélectionné${assignees.length > 1 ? 's' : ''}`
                    : 'Choisir un ou plusieurs collaborateurs'
                  }
                </span>
                
                {/* SVG Chevron (Figma: Vector 1) */}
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

              {/* Dropdown de colaboradores */}
              {isDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '8px',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                    zIndex: 1000
                  }}
                >
                  {loadingMembers ? (
                    <div style={{ padding: '16px', textAlign: 'center' }}>
                      <span style={{ fontFamily: 'Inter', fontSize: '14px', color: '#6B7280' }}>
                        Chargement...
                      </span>
                    </div>
                  ) : projectMembers.length === 0 ? (
                    <div style={{ padding: '16px', textAlign: 'center' }}>
                      <span style={{ fontFamily: 'Inter', fontSize: '14px', color: '#6B7280' }}>
                        Aucun collaborateur disponible
                      </span>
                    </div>
                  ) : (
                    projectMembers.map((member) => {
                      const memberName = member.name || member.email || 'Sem nome';
                      const initials = memberName.split(' ').map((p: string) => p[0]).join('').toUpperCase().slice(0, 2);
                      const isSelected = assignees.includes(member.id);
                      
                      return (
                        <div
                          key={member.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isSelected) {
                              setAssignees(assignees.filter(id => id !== member.id));
                            } else {
                              setAssignees([...assignees, member.id]);
                            }
                          }}
                          style={{
                            padding: '12px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            cursor: 'pointer',
                            backgroundColor: isSelected ? '#F3F4F6' : '#FFFFFF',
                            borderBottom: '1px solid #E5E7EB',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.backgroundColor = '#F9FAFB';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isSelected) {
                              e.currentTarget.style.backgroundColor = '#FFFFFF';
                            }
                          }}
                        >
                          {/* Checkbox */}
                          <div
                            style={{
                              width: '16px',
                              height: '16px',
                              border: isSelected ? 'none' : '2px solid #D1D5DB',
                              borderRadius: '4px',
                              backgroundColor: isSelected ? '#FF8B42' : 'transparent',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0
                            }}
                          >
                            {isSelected && (
                              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            )}
                          </div>

                          {/* Avatar circle */}
                          <div
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              backgroundColor: '#FF8B42',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontFamily: 'Inter',
                              fontWeight: 600,
                              fontSize: '12px',
                              color: '#FFFFFF',
                              flexShrink: 0
                            }}
                          >
                            {initials}
                          </div>

                          {/* Name */}
                          <span
                            style={{
                              fontFamily: 'Inter',
                              fontWeight: 400,
                              fontSize: '14px',
                              color: '#000000',
                              flex: 1
                            }}
                          >
                            {memberName}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Frame 62 - Statut (Figma: 19:995) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignSelf: 'stretch',
                gap: '16px'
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
                Statut :
              </label>
              
              {/* Frame 61 - Tags (Figma: 19:997) */}
              <div
                className="edit-task-status-buttons"
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setStatus(option.value as any)}
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '4px 16px',
                      backgroundColor: status === option.value ? option.bg : 'transparent',
                      border: status === option.value ? 'none' : `1px solid ${option.color}`,
                      borderRadius: '50px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '1.21em',
                        color: option.color
                      }}
                    >
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Button Enregistrer (Figma: 19:1001) */}
        <button
          onClick={handleSubmit}
          disabled={!isFormValid || isSubmitting}
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
            padding: '13px 74px',
            width: '244px',
            height: '50px',
            backgroundColor: isFormValid && !isSubmitting ? '#1F1F1F' : '#E5E7EB',
            borderRadius: '10px',
            border: 'none',
            cursor: isFormValid && !isSubmitting ? 'pointer' : 'not-allowed',
            alignSelf: 'center'
          }}
        >
          <span
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '1.21em',
              textAlign: 'center',
              color: isFormValid && !isSubmitting ? '#FFFFFF' : '#9CA3AF'
            }}
          >
            {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
          </span>
        </button>

        {/* Error message */}
        {error && (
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
              {error}
            </span>
          </div>
        )}
      </div>
    </Modal>
  );
}
