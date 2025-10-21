'use client';

import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { taskService, CreateTaskData } from '@/services/tasks';
import { projectService } from '@/services/projects';
import { useAuth } from '@/contexts/AuthContext';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  onTaskCreated?: () => void;
  initialData?: {
    title?: string;
    description?: string;
    priority?: 'low' | 'medium' | 'high';
    estimatedDuration?: string;
  };
}

export default function CreateTaskModal({ isOpen, onClose, projectId, onTaskCreated, initialData }: CreateTaskModalProps) {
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

  // Preencher campos com dados da IA quando disponível
  useEffect(() => {
    if (initialData && isOpen) {

      if (initialData.title) setTitle(initialData.title);
      if (initialData.description) setDescription(initialData.description);
    }
  }, [initialData, isOpen]);

  // Récupérer les membres du projet quand le modal s'ouvre
  useEffect(() => {
    const fetchProjectMembers = async () => {
      if (!isOpen || !projectId) return;

      try {
        setLoadingMembers(true);

        
        const projectData = await projectService.getProjectById(projectId) as any;
        // Extraire les membres et le propriétaire
        const members = [];
        const addedIds = new Set(); // Éviter les doublons
        
        // Ajouter l'utilisateur actuel en premier (Moi)
        if (user && user.id) {
          members.push({
            id: user.id,
            name: 'Moi',
            email: user.email,
            role: 'Vous'
          });
          addedIds.add(user.id);
        }
        
        // Ajouter le propriétaire
        if (projectData.owner) {
          const ownerId = projectData.owner.id || projectData.ownerId;
          
          // Éviter d'ajouter l'utilisateur actuel à nouveau
          if (addedIds.has(ownerId)) {

          } else {
            members.push({
              id: ownerId,
              name: projectData.owner.name || projectData.owner.email,
              email: projectData.owner.email,
              role: 'Owner'
            });
            addedIds.add(ownerId);
          }
        }
        
        // Ajouter les autres membres
        if (projectData.members && projectData.members.length > 0) {

          projectData.members.forEach((member: any, index: number) => {
            const user = member.user || member;
            const userId = user.id || member.userId;
            
            // Éviter d'ajouter le propriétaire à nouveau
            if (addedIds.has(userId)) {
              return;
            }
            members.push({
              id: userId,
              name: user.name || user.email,
              email: user.email,
              role: member.role || 'Member'
            });
            addedIds.add(userId);
          });
        }
        

        setProjectMembers(members);
      } catch (err) {
      } finally {
        setLoadingMembers(false);
      }
    };

    fetchProjectMembers();
  }, [isOpen, projectId]);

  // Valider que les champs obligatoires sont remplis
  const isFormValid = title.trim() !== '' && description.trim() !== '' && dueDate.trim() !== '';

  const handleSubmit = async () => {
    if (!isFormValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      // Converter status do frontend para backend
      const backendStatus = status === 'À faire' ? 'TODO' : 
                           status === 'En cours' ? 'IN_PROGRESS' : 'DONE';







      
      
      const taskData: CreateTaskData = {
        title,
        description,
        dueDate,
        status: backendStatus as 'TODO' | 'IN_PROGRESS' | 'DONE',
        assigneeIds: assignees,
        projectId
      };
      

      await taskService.createTask(taskData);



      // Reset form
      setTitle('');
      setDescription('');
      setDueDate('');
      setAssignees([]);
      setStatus('À faire');
      
      // Notificar parent component
      if (onTaskCreated) {
        onTaskCreated();
      }
      
      onClose();
    } catch (err: any) {
      setError(err.message || 'Erro ao criar tarefa');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    // Reset form on close
    setTitle('');
    setDescription('');
    setDueDate('');
    setAssignees([]);
    setStatus('À faire');
    setIsDropdownOpen(false);
    setError(null);
    setProjectMembers([]);
    onClose();
  };

  const statusOptions = [
    { value: 'À faire', label: 'À faire', bg: '#FFE0E0', color: '#EF4444' },
    { value: 'En cours', label: 'En cours', bg: '#FFF0D7', color: '#E08D00' },
    { value: 'Terminée', label: 'Terminée', bg: '#F1FFF7', color: '#27AE60' }
  ];

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div
        className="create-task-modal"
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
            Créer une tâche
          </h2>

          {/* Error Message */}
          {error && (
            <div
              style={{
                padding: '12px 16px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #EF4444',
                borderRadius: '4px',
                marginBottom: '16px'
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: '#EF4444'
                }}
              >
                {error}
              </span>
            </div>
          )}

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
                  height: '53px',
                  padding: '0 17px',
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
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{
                  width: '100%',
                  height: '53px',
                  padding: '0 17px',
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

            {/* Échéance Field */}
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
                Échéance*
              </label>
              <div
                style={{
                  width: '100%',
                  padding: '19px 17px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '4px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: '10px',
                  boxSizing: 'border-box',
                  position: 'relative'
                }}
              >
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="custom-date-input"
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                    padding: '19px 17px',
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '1.21em',
                    color: '#000000',
                    backgroundColor: 'transparent',
                    boxSizing: 'border-box',
                    cursor: 'pointer'
                  }}
                  onFocus={(e) => {
                    e.target.parentElement!.style.borderColor = '#1F1F1F';
                  }}
                  onBlur={(e) => {
                    e.target.parentElement!.style.borderColor = '#E5E7EB';
                  }}
                />
                {/* Ícone de calendário customizado */}
                <img
                  src="/images/icons/calendar-icon.svg"
                  alt="Calendário"
                  style={{
                    width: '20px',
                    height: '20px',
                    pointerEvents: 'none',
                    position: 'relative',
                    zIndex: 1
                  }}
                />
              </div>
              <style jsx>{`
                .custom-date-input::-webkit-calendar-picker-indicator {
                  opacity: 0;
                  position: absolute;
                  right: 17px;
                  cursor: pointer;
                  width: 20px;
                  height: 20px;
                }
              `}</style>
            </div>

            {/* Assigné à Field */}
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
                Assigné à :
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
                    color: assignees.length > 0 ? '#000000' : '#6B7280',
                    width: '221px'
                  }}
                >
                  {assignees.length > 0 
                    ? `${assignees.length} collaborateur${assignees.length > 1 ? 's' : ''} sélectionné${assignees.length > 1 ? 's' : ''}`
                    : 'Choisir un ou plusieurs collaborateurs'
                  }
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

              {/* Dropdown com lista de membros */}
              {isDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    right: 0,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '4px',
                    maxHeight: '200px',
                    overflowY: 'auto',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    zIndex: 10
                  }}
                >
                  {loadingMembers ? (
                    <div style={{ padding: '16px', textAlign: 'center' }}>
                      <span style={{ 
                        fontFamily: 'Inter', 
                        fontSize: '14px', 
                        color: '#6B7280' 
                      }}>
                        Chargement...
                      </span>
                    </div>
                  ) : projectMembers.length === 0 ? (
                    <div style={{ padding: '16px', textAlign: 'center' }}>
                      <span style={{ 
                        fontFamily: 'Inter', 
                        fontSize: '14px', 
                        color: '#6B7280' 
                      }}>
                        Aucun collaborateur disponible
                      </span>
                    </div>
                  ) : (
                    projectMembers.map((member) => (
                      <div
                        key={member.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Toggle seleção
                          if (assignees.includes(member.id)) {
                            const newAssignees = assignees.filter(id => id !== member.id);

                            setAssignees(newAssignees);
                          } else {
                            const newAssignees = [...assignees, member.id];

                            setAssignees(newAssignees);
                          }
                        }}
                        style={{
                          padding: '12px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          cursor: 'pointer',
                          backgroundColor: assignees.includes(member.id) ? '#F3F4F6' : '#FFFFFF',
                          borderBottom: '1px solid #E5E7EB',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          if (!assignees.includes(member.id)) {
                            e.currentTarget.style.backgroundColor = '#F9FAFB';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!assignees.includes(member.id)) {
                            e.currentTarget.style.backgroundColor = '#FFFFFF';
                          }
                        }}
                      >
                        {/* Checkbox */}
                        <div
                          style={{
                            width: '16px',
                            height: '16px',
                            border: '2px solid #E5E7EB',
                            borderRadius: '3px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: assignees.includes(member.id) ? '#1F1F1F' : '#FFFFFF'
                          }}
                        >
                          {assignees.includes(member.id) && (
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4L3.5 6.5L9 1" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                          )}
                        </div>
                        
                        {/* Nome do membro */}
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '14px',
                            color: '#1F1F1F'
                          }}>
                            {member.name}
                          </div>
                          <div style={{
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '12px',
                            color: '#6B7280'
                          }}>
                            {member.email}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Statut Section */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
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
                Statut :
              </label>
              <div
                className="create-task-status-buttons"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {

                      setStatus(option.value as any);
                    }}
                    style={{
                      padding: '4px 16px',
                      backgroundColor: status === option.value ? option.bg : '#FFFFFF',
                      border: status === option.value ? 'none' : '1px solid #E5E7EB',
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
                        color: status === option.value ? option.color : '#6B7280'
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

        {/* Submit Button */}
        <button
          type="button"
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
            {isSubmitting ? 'Création en cours...' : '+ Ajouter une tâche'}
          </span>
        </button>
      </div>
    </Modal>
  );
}
