'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { EditProjectModal, CreateTaskModal, EditTaskModal, AITaskModal, ProjectTaskCard, ConfirmModal } from '@/components/ui';
import { projectService } from '@/services/projects';
import { taskService } from '@/services/tasks';

export default function ProjectDetailPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateTaskModalOpen, setIsCreateTaskModalOpen] = useState(false);
  const [isEditTaskModalOpen, setIsEditTaskModalOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [projectLoading, setProjectLoading] = useState(true);
  const [taskToEdit, setTaskToEdit] = useState<any>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [isDeletingTask, setIsDeletingTask] = useState(false);
  const [aiGeneratedTask, setAiGeneratedTask] = useState<any>(null);

  // Fonction pour récupérer les données du projet (extraite pour pouvoir être réutilisée)
  const fetchProject = async () => {
    if (!isAuthenticated || !params.id) {
      return;
    }

    try {
      // Utiliser le même service que la page de liste
      const data = await projectService.getProjectById(params.id as string) as any;

      if (data && data.id) {
        setProject(data);

        // Mapear tarefas do projeto
        if (data.tasks && data.tasks.length > 0) {
          
          const mappedTasks = data.tasks.map((task: any) => {
            
            // Traiter les assignés - peut venir comme tableau d'objets avec user
            const assignees = (task.assignees || task.assignedUsers || []).map((assignee: any) => {
              const user = assignee.user || assignee;
              const name = user.name || user.email || 'Sem nome';
              
              // Générer les initiales du nom
              const initials = name
                .split(' ')
                .map((part: string) => part[0])
                .join('')
                .toUpperCase()
                .slice(0, 2);
              
              return {
                initials,
                name
              };
            });


            // Traiter les commentaires - peut venir avec author comme objet
            const comments = (task.comments || []).map((comment: any) => {
              const author = comment.author || comment.user;
              const authorName = typeof author === 'string' ? author : (author?.name || author?.email || 'Anonyme');
              
              // Générer les initiales de l'auteur
              const authorInitials = authorName
                .split(' ')
                .map((part: string) => part[0])
                .join('')
                .toUpperCase()
                .slice(0, 2);

              return {
                author: authorName,
                authorInitials: authorInitials,
                timestamp: comment.createdAt ? new Date(comment.createdAt).toLocaleDateString('fr-FR', { 
                  day: 'numeric', 
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit'
                }) : 'Maintenant',
                content: comment.content || comment.text || '',
                isOwner: comment.isOwner || false
              };
            });

              const mappedStatus = 
                (task.status === 'TODO' || task.status === 'A_FAIRE' || task.status === 'À faire') ? 'À faire' :
                (task.status === 'IN_PROGRESS' || task.status === 'EN_COURS' || task.status === 'En cours') ? 'En cours' : 
                (task.status === 'DONE' || task.status === 'COMPLETED' || task.status === 'Terminée') ? 'Terminée' : 
                'À faire'; // default
              
              const mappedStatusColor = 
                (task.status === 'TODO' || task.status === 'A_FAIRE' || task.status === 'À faire')
                  ? { bg: '#FFE0E0', text: '#EF4444' }
                : (task.status === 'IN_PROGRESS' || task.status === 'EN_COURS' || task.status === 'En cours')
                  ? { bg: '#FFF0D7', text: '#E08D00' }
                : (task.status === 'DONE' || task.status === 'COMPLETED' || task.status === 'Terminée')
                  ? { bg: '#F1FFF7', text: '#27AE60' }
                  : { bg: '#FFE0E0', text: '#EF4444' }; // default
              

              return {
                id: task.id,
                title: task.title || task.name || 'Sem título',
                description: task.description || 'Sem descrição',
                status: mappedStatus,
                statusColor: mappedStatusColor,
                dueDate: task.dueDate ? new Date(task.dueDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : 'Pas de date',
                dueDateISO: task.dueDate ? task.dueDate.split('T')[0] : '', // Data no formato YYYY-MM-DD
                assignees,
                assigneeIds: (task.assignees || []).map((a: any) => a.user?.id || a.userId),
                comments
              };
        });
        
        setTasks(mappedTasks);
      } else {
        setTasks([]);
      }
    } else {
      // Projeto não encontrado
    }
  } catch (error: any) {
    // Erro ao buscar projeto
  } finally {
    setProjectLoading(false);
  }
};

// useEffect para buscar dados do projeto
useEffect(() => {
  fetchProject();
}, [isAuthenticated, params.id]);

  // Fonction pour supprimer une tâche
  const handleDeleteTask = (taskId: string | number) => {
    setTaskToDelete(String(taskId));
    setIsDeleteConfirmOpen(true);
  };

  // Fonction qui supprime réellement la tâche après confirmation
  const confirmDeleteTask = async () => {
    if (!taskToDelete) return;

    try {
      setIsDeletingTask(true);
      
      // Passer projectId pour utiliser la bonne route du backend
      await taskService.deleteTask(taskToDelete, params.id as string);
      
      // Fermer le modal et effacer l'état
      setIsDeleteConfirmOpen(false);
      setTaskToDelete(null);
      
      // Mettre à jour la liste des tâches
      await fetchProject();
    } catch (error: any) {
      alert('Erreur lors de la suppression de la tâche: ' + (error.message || 'Erreur inconnue'));
    } finally {
      setIsDeletingTask(false);
    }
  };

  // Fonction pour éditer une tâche
  const handleEditTask = (taskId: string | number) => {
    // Encontrar a tarefa completa
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setTaskToEdit(task);
      setIsEditTaskModalOpen(true);
    }
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Fermer le dropdown en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isStatusDropdownOpen && !target.closest('[data-dropdown="status"]')) {
        setIsStatusDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isStatusDropdownOpen]);

  if (!isAuthenticated) {
    return null;
  }

  // Não mostrar nada enquanto está carregando
  if (projectLoading) {
    return null;
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Projeto não encontrado</p>
          <Link href="/projects" className="text-orange-600 hover:underline mt-4 inline-block">
            Voltar para projetos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
      <Header />
      
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="project-detail-container" style={{ width: '100%', maxWidth: '1440px', margin: '0 auto', padding: '66px 96px' }}>
          
          {/* Back Button + Title Section */}
          <div className="project-detail-header" style={{ marginBottom: '72px' }}>
            <div className="project-detail-title-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '14px' }}>
              <div className="project-detail-title-section" style={{ display: 'flex', alignItems: 'flex-end', gap: '16px' }}>
                {/* Back Button */}
                <Link 
                  href="/projects"
                  style={{ 
                    width: '57px', 
                    height: '57px', 
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    textDecoration: 'none'
                  }}
                >
                  <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
                    <path d="M1 6L6 1M1 6L6 11M1 6H14" stroke="#000000" strokeWidth="1"/>
                  </svg>
                </Link>

                {/* Title + Edit Link */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h1 style={{ 
                      fontFamily: 'Manrope', 
                      fontWeight: 600, 
                      fontSize: '24px', 
                      lineHeight: '32.78px',
                      color: '#1F1F1F',
                      margin: 0 
                    }}>
                      {project?.name || 'Nom du projet'}
                    </h1>
                    <button 
                      onClick={() => setIsEditModalOpen(true)}
                      style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '14px', 
                        lineHeight: '16.94px',
                        color: '#D3590B',
                        textDecoration: 'none',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0
                      }}
                    >
                      Modifier
                    </button>
                  </div>

                  <p style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '18px', 
                    lineHeight: '21.78px',
                    color: '#6B7280',
                    margin: 0,
                    maxWidth: '716px'
                  }}>
                    {project?.description || 'Description du projet'}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="project-detail-action-btns" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => setIsCreateTaskModalOpen(true)}
                  style={{ 
                    backgroundColor: '#1F1F1F',
                    borderRadius: '10px',
                    width: '141px',
                    height: '50px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#000000';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1F1F1F';
                  }}
                >
                  <span style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '16px', 
                    lineHeight: '19.36px',
                    color: '#FFFFFF'
                  }}>
                    Créer une tâche
                  </span>
                </button>

                <button 
                  onClick={() => setIsAIModalOpen(true)}
                  style={{ 
                    backgroundColor: '#D3590B',
                    borderRadius: '10px',
                    width: '94px',
                    height: '50px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <Image 
                    src="/icons/star_1.svg" 
                    alt="Star" 
                    width={21} 
                    height={21}
                    style={{ filter: 'brightness(0) invert(1)' }}
                  />
                  <span style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '16px', 
                    lineHeight: '19.36px',
                    color: '#FFFFFF'
                  }}>
                    IA
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Contributors Section */}
          <div className="project-detail-contributors" style={{ 
            backgroundColor: '#F3F4F6', 
            borderRadius: '10px',
            padding: '20px 50px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 600, 
                  fontSize: '18px', 
                  lineHeight: '24.59px',
                  color: '#1F1F1F',
                  margin: 0 
                }}>
                  Contributeurs
                </h2>
                <span style={{ 
                  fontFamily: 'Inter', 
                  fontWeight: 400, 
                  fontSize: '16px', 
                  lineHeight: '19.36px',
                  color: '#6B7280'
                }}>
                  {project?.members?.length || 0} personne{(project?.members?.length || 0) !== 1 ? 's' : ''}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {/* Owner (se existir) */}
                {project?.owner && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ 
                      width: '27px', 
                      height: '27px', 
                      backgroundColor: '#FFE8D9',
                      borderRadius: '13.5px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '10px', 
                        lineHeight: '12.1px',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        color: '#0F0F0F'
                      }}>
                        {(project.owner.name || project.owner.email || 'U')
                          .split(' ')
                          .map((part: string) => part[0])
                          .join('')
                          .toUpperCase()
                          .slice(0, 2)}
                      </span>
                    </div>
                    <div style={{ 
                      backgroundColor: '#FFE8D9',
                      borderRadius: '50px',
                      padding: '4px 16px'
                    }}>
                      <span style={{ 
                        fontFamily: 'Inter', 
                        fontWeight: 400, 
                        fontSize: '14px', 
                        lineHeight: '16.94px',
                        color: '#D3590B'
                      }}>
                        Propriétaire
                      </span>
                    </div>
                  </div>
                )}

                {/* Members */}
                {project?.members && project.members.length > 0 && project.members.map((member: any, index: number) => {
                  const memberUser = member.user || member;
                  const memberName = memberUser.name || memberUser.email || 'Utilisateur';
                  const initials = memberName
                    .split(' ')
                    .map((part: string) => part[0])
                    .join('')
                    .toUpperCase()
                    .slice(0, 2);

                  return (
                    <div key={member.userId || member.id || index} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <div style={{ 
                        width: '27px', 
                        height: '27px', 
                        backgroundColor: '#E5E7EB',
                        border: '1px solid #FFFFFF',
                        borderRadius: '13.5px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <span style={{ 
                          fontFamily: 'Inter', 
                          fontWeight: 400, 
                          fontSize: '10px', 
                          lineHeight: '12.1px',
                          letterSpacing: '0.02em',
                          textTransform: 'uppercase',
                          color: '#0F0F0F'
                        }}>
                          {initials}
                        </span>
                      </div>
                      <div style={{ 
                        backgroundColor: '#E5E7EB',
                        borderRadius: '50px',
                        padding: '4px 16px'
                      }}>
                        <span style={{ 
                          fontFamily: 'Inter', 
                          fontWeight: 400, 
                          fontSize: '14px', 
                          lineHeight: '16.94px',
                          color: '#6B7280'
                        }}>
                          {memberName}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Se não houver membros nem owner */}
                {(!project?.owner && (!project?.members || project.members.length === 0)) && (
                  <span style={{ 
                    fontFamily: 'Inter', 
                    fontSize: '14px', 
                    color: '#9CA3AF',
                    fontStyle: 'italic'
                  }}>
                    Aucun contributeur
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Tasks Section */}
          <div className="project-detail-tasks" style={{ 
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '10px',
            padding: '40px 59px'
          }}>
            {/* Header */}
            <div className="project-detail-tasks-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              {/* Left: Title + Subtitle */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h2 style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 600, 
                  fontSize: '18px', 
                  lineHeight: '24.59px',
                  color: '#1F1F1F',
                  margin: 0 
                }}>
                  Tâches
                </h2>
                <p style={{ 
                  fontFamily: 'Inter', 
                  fontWeight: 400, 
                  fontSize: '16px', 
                  lineHeight: '19.36px',
                  color: '#6B7280',
                  margin: 0
                }}>
                  Par ordre de priorité
                </p>
              </div>

              {/* Right: View Toggle + Filters + Search */}
              <div className="project-detail-controls" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {/* View Toggle */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => setViewMode('list')}
                    style={{ 
                      backgroundColor: viewMode === 'list' ? '#FFE8D9' : '#FFFFFF',
                      borderRadius: '8px',
                      padding: '14px 16px',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <Image
                      src="/images/icons/list-icon.svg"
                      alt="Liste"
                      width={16}
                      height={16}
                      style={{
                        filter: 'invert(36%) sepia(73%) saturate(1638%) hue-rotate(8deg) brightness(94%) contrast(93%)'
                      }}
                    />
                    <span style={{ 
                      fontFamily: 'Inter', 
                      fontWeight: 400, 
                      fontSize: '14px', 
                      lineHeight: '1.21',
                      color: '#D3590B'
                    }}>
                      Liste
                    </span>
                  </button>

                  <button 
                    onClick={() => setViewMode('calendar')}
                    style={{ 
                      backgroundColor: viewMode === 'calendar' ? '#FFE8D9' : '#FFFFFF',
                      borderRadius: '8px',
                      padding: '14px 16px',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <Image
                      src="/images/icons/calendar-icon.svg"
                      alt="Calendrier"
                      width={15}
                      height={17}
                      style={{
                        filter: 'invert(36%) sepia(73%) saturate(1638%) hue-rotate(8deg) brightness(94%) contrast(93%)'
                      }}
                    />
                    <span style={{ 
                      fontFamily: 'Inter', 
                      fontWeight: 400, 
                      fontSize: '14px', 
                      lineHeight: '1.21',
                      color: '#D3590B'
                    }}>
                      Calendrier
                    </span>
                  </button>
                </div>

                {/* Status Dropdown */}
                <div style={{ position: 'relative' }} data-dropdown="status">
                  <button
                    onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                    style={{ 
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '24px',
                      width: '152px',
                      height: '63px',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{ 
                      fontFamily: 'Inter', 
                      fontWeight: 400, 
                      fontSize: '14px', 
                      lineHeight: '16.94px',
                      color: '#6B7280'
                    }}>
                      {selectedStatus || 'Statut'}
                    </span>
                    <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                      <path d="M1 1L8 7L15 1" stroke="#0F0F0F" strokeWidth="1"/>
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {isStatusDropdownOpen && (
                    <div style={{ 
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      marginTop: '4px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      width: '152px',
                      boxShadow: '0px 4px 12px 1px rgba(0, 0, 0, 0.08)',
                      zIndex: 1000,
                      overflow: 'hidden'
                    }}>
                      <button
                        onClick={() => {
                          setSelectedStatus(null);
                          setIsStatusDropdownOpen(false);
                        }}
                        style={{ 
                          width: '100%',
                          padding: '12px 16px',
                          backgroundColor: '#FFFFFF',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'Inter',
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '16.94px',
                          color: '#6B7280',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#F9FAFB';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFFFFF';
                        }}
                      >
                        Tous les statuts
                      </button>
                      <button
                        onClick={() => {
                          setSelectedStatus('À faire');
                          setIsStatusDropdownOpen(false);
                        }}
                        style={{ 
                          width: '100%',
                          padding: '12px 16px',
                          backgroundColor: '#FFFFFF',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'Inter',
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '16.94px',
                          color: '#EF4444',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#F9FAFB';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFFFFF';
                        }}
                      >
                        À faire
                      </button>
                      <button
                        onClick={() => {
                          setSelectedStatus('En cours');
                          setIsStatusDropdownOpen(false);
                        }}
                        style={{ 
                          width: '100%',
                          padding: '12px 16px',
                          backgroundColor: '#FFFFFF',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'Inter',
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '16.94px',
                          color: '#E08D00',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#F9FAFB';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFFFFF';
                        }}
                      >
                        En cours
                      </button>
                      <button
                        onClick={() => {
                          setSelectedStatus('Terminée');
                          setIsStatusDropdownOpen(false);
                        }}
                        style={{ 
                          width: '100%',
                          padding: '12px 16px',
                          backgroundColor: '#FFFFFF',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'Inter',
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '16.94px',
                          color: '#27AE60',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#F9FAFB';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#FFFFFF';
                        }}
                      >
                        Terminée
                      </button>
                    </div>
                  )}
                </div>

                {/* Search Input */}
                <div 
                  style={{
                    width: '283px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    padding: '23px 32px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative'
                  }}
                >
                  <input
                    type="text"
                    placeholder="Rechercher une tâche"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      backgroundColor: 'transparent',
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '16.94px',
                      color: '#000000',
                      textAlign: 'left'
                    }}
                  />
                  <Image
                    src="/images/icons/search-icon.svg"
                    alt="Search"
                    width={14}
                    height={14}
                    style={{
                      position: 'absolute',
                      right: '32px'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Tasks List */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '17px' }}>
              {tasks
                .filter(task => !selectedStatus || task.status === selectedStatus)
                .filter(task => 
                  !searchTerm || 
                  task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  task.description.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((task) => (
                  <ProjectTaskCard
                    key={task.id}
                    id={task.id}
                    projectId={Array.isArray(params.id) ? params.id[0] : params.id}
                    title={task.title}
                    description={task.description}
                    status={task.status}
                    statusColor={task.statusColor}
                    dueDate={task.dueDate}
                    assignees={task.assignees}
                    comments={task.comments}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Project Modal */}
      <EditProjectModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        projectId={params.id as string}
        initialData={{
          title: project?.name || '',
          description: project?.description || '',
          contributors: project?.members?.map((m: any) => m.userId || m.id) || []
        }}
        onSubmit={async (data) => {
          try {
            
            await projectService.updateProject({
              id: params.id as string,
              name: data.title,
              description: data.description,
            });
            
            
            // Recarregar o projeto para mostrar as mudanças (incluindo contribuidores atualizados)
            await fetchProject();
            
          } catch (error: any) {
            throw error; // Propagar erro para o modal mostrar mensagem
          }
        }}
      />

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isCreateTaskModalOpen}
        onClose={() => {
          setIsCreateTaskModalOpen(false);
          setAiGeneratedTask(null); // Effacer les données de l'IA en fermant
        }}
        projectId={params.id as string}
        initialData={aiGeneratedTask || undefined}
        onTaskCreated={() => {
          setAiGeneratedTask(null); // Effacer les données de l'IA après création
          // Recharger le projet pour mettre à jour la liste des tâches
          fetchProject();
        }}
      />

      {/* Edit Task Modal */}
      {taskToEdit && (
        <EditTaskModal
          isOpen={isEditTaskModalOpen}
          onClose={() => {
            setIsEditTaskModalOpen(false);
            setTaskToEdit(null);
          }}
          projectId={params.id as string}
          taskId={taskToEdit.id}
          initialData={{
            title: taskToEdit.title,
            description: taskToEdit.description,
            dueDate: taskToEdit.dueDateISO || '',
            status: taskToEdit.status,
            assignees: taskToEdit.assigneeIds || []
          }}
          onTaskUpdated={() => {
            fetchProject();
          }}
        />
      )}

      {/* AI Task Modal */}
      <AITaskModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        projectName={project?.name}
        onSubmit={(taskData) => {
          // Sauvegarder la tâche générée
          setAiGeneratedTask(taskData);
          // Fermer le modal IA
          setIsAIModalOpen(false);
          // Ouvrir le modal de création de tâche avec les données pré-remplies
          setIsCreateTaskModalOpen(true);
        }}
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={isDeleteConfirmOpen}
        onClose={() => {
          setIsDeleteConfirmOpen(false);
          setTaskToDelete(null);
        }}
        onConfirm={confirmDeleteTask}
        title="Supprimer la tâche"
        message="Voulez-vous vraiment supprimer cette tâche ? Cette action est irréversible."
        confirmText="Supprimer"
        cancelText="Annuler"
        confirmButtonColor="#EF4444"
        isLoading={isDeletingTask}
      />

      <Footer />
    </div>
  );
}