'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CreateProjectModal } from '@/components/ui';
import { projectService } from '@/services/projects';
import { BackendProject } from '@/types/backend';

export default function ProjectsPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<BackendProject[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Charger les projets depuis le serveur
  useEffect(() => {
    async function loadProjects() {
      if (!isAuthenticated) {

        return;
      }
      

      
      try {
        setError(null);
        const data = await projectService.getProjects() as any;

        setProjects(data);
      } catch (err: any) {
        setError(err.message || 'Erro ao carregar os projetos');
      }
    }

    loadProjects();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  // Fonction auxiliaire pour obtenir les initiales du nom
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Fonction pour obtenir le propriétaire (owner du backend)
  const getOwner = (project: BackendProject) => {
    return project.owner;
  };

  // Fonction pour obtenir les autres membres (non propriétaires)
  const getOtherMembers = (project: BackendProject) => {
    return project.members;
  };

  // Fonction pour recharger les projets
  const handleProjectCreated = async () => {
    try {
      const data = await projectService.getProjects() as any;
      setProjects(data);
      setIsModalOpen(false);
    } catch (err: any) {
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col"
      style={{
        backgroundColor: '#F9FAFB'
      }}
    >
      {/* Header Component */}
      <Header />

      {/* Main Content Wrapper */}
      <div className="w-full flex justify-center" style={{ flex: 1 }}>
        <div style={{ width: '100%', maxWidth: '1440px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Main Content */}
      <main 
        className="projects-main"
        style={{
          flex: 1,
          padding: '66px 96px'
        }}
      >
        {/* Title Section with Button */}
        <div 
          className="projects-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '93px',
            width: '100%'
          }}
        >
          {/* Title */}
          <div 
            className="projects-title"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              width: '530px'
            }}
          >
            <h1 
              style={{
                fontFamily: 'Manrope',
                fontWeight: 600,
                fontSize: '24px',
                lineHeight: '1.366',
                color: '#1F1F1F',
                margin: 0
              }}
            >
              Mes projets
            </h1>
            <p 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '1.21',
                color: '#000000',
                margin: 0
              }}
            >
              Gérez vos projets
            </p>
          </div>

          {/* Create Project Button */}
          <button 
            className="projects-create-btn"
            onClick={() => setIsModalOpen(true)}
            style={{
              width: '181px',
              height: '50px',
              backgroundColor: '#1F1F1F',
              borderRadius: '10px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#000000';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1F1F1F';
            }}
          >
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '1.21',
                color: '#FFFFFF'
              }}
            >
              + Créer un projet
            </span>
          </button>
        </div>

        {/* Create Project Modal */}
        <CreateProjectModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleProjectCreated}
        />

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            <p className="font-medium">Erro ao carregar projetos</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!error && projects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Aucun projet trouvé</p>
            <p className="text-gray-500 text-sm mt-2">Créez votre premier projet pour commencer</p>
          </div>
        )}

        {/* Projects Grid */}
        {!error && projects.length > 0 && (
        <div 
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
            columnGap: '14px',
            rowGap: '14px',
            width: '100%'
          }}
        >
          {projects.map((project) => {
            const owner = getOwner(project);
            const otherMembers = getOtherMembers(project);

            // Calculer la progression à partir des tâches du projet
            const totalTasks = project._count.tasks;
            const completedTasks = project.completedTasksCount || 0;
            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
            
            return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="project-card"
              style={{
                textDecoration: 'none',
                minWidth: '380px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '10px',
                padding: '30px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: '56px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Project Header */}
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <h3 
                  style={{
                    fontFamily: 'Manrope',
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '1.366',
                    color: '#1F1F1F',
                    margin: 0
                  }}
                >
                  {project.name}
                </h3>
                <p 
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '1.21',
                    color: '#6B7280',
                    margin: 0
                  }}
                >
                  {project.description}
                </p>
              </div>

              {/* Progress Section */}
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '16px'
                }}
              >
                {/* Progress Header */}
                <div 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%'
                  }}
                >
                  <span 
                    style={{
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '1.21',
                      color: '#6B7280'
                    }}
                  >
                    Progression
                  </span>
                  <span 
                    style={{
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '1.21',
                      color: '#1F1F1F',
                      textAlign: 'right'
                    }}
                  >
                    {progress}%
                  </span>
                </div>

                {/* Progress Bar and Tasks */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    gap: '8px'
                  }}
                >
                  {/* Progress Bar */}
                  <div 
                    style={{
                      width: '100%',
                      height: '7px',
                      backgroundColor: '#E5E7EB',
                      borderRadius: '40px'
                    }}
                  >
                    <div 
                      style={{
                        width: `${progress}%`,
                        height: '100%',
                        backgroundColor: '#D3590B',
                        borderRadius: '40px'
                      }}
                    />
                  </div>

                  {/* Tasks Count */}
                  <div 
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-start',
                      width: '100%'
                    }}
                  >
                    <span 
                      style={{
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '10px',
                        lineHeight: '1.21',
                        color: '#6B7280'
                      }}
                    >
                      {completedTasks}/{totalTasks} tâches terminées
                    </span>
                  </div>
                </div>
              </div>

              {/* Team Section */}
              <div 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                  width: '180px'
                }}
              >
                {/* Team Header */}
                <div 
                  style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center'
                  }}
                >
                  <Image
                    src="/icons/team-icon.svg"
                    alt="Team"
                    width={12}
                    height={11}
                  />
                  <span 
                    style={{
                      fontFamily: 'Inter',
                      fontWeight: 400,
                      fontSize: '10px',
                      lineHeight: '1.21',
                      color: '#6B7280'
                    }}
                  >
                    Équipe ({project.members.length + 1})
                  </span>
                </div>

                {/* Team Members */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    gap: '4px'
                  }}
                >
                  {/* Owner */}
                  {owner && (
                  <div 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <div 
                      style={{
                        width: '27px',
                        height: '27px',
                        backgroundColor: '#FFE8D9',
                        borderRadius: '13.5px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}
                    >
                      <span 
                        style={{
                          fontFamily: 'Inter',
                          fontWeight: 400,
                          fontSize: '10px',
                          lineHeight: '1.21',
                          letterSpacing: '2%',
                          textTransform: 'uppercase',
                          color: '#0F0F0F'
                        }}
                      >
                        {getInitials(owner.name)}
                      </span>
                    </div>
                    <div 
                      style={{
                        backgroundColor: '#FFE8D9',
                        borderRadius: '50px',
                        padding: '4px 16px'
                      }}
                    >
                      <span 
                        style={{
                          fontFamily: 'Inter',
                          fontWeight: 400,
                          fontSize: '14px',
                          lineHeight: '1.21',
                          color: '#D3590B'
                        }}
                      >
                        Propriétaire
                      </span>
                    </div>
                  </div>
                  )}

                  {/* Other Members */}
                  <div 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginLeft: '-4px'
                    }}
                  >
                    {otherMembers.slice(0, 3).map((member, idx) => (
                      <div 
                        key={member.userId}
                        style={{
                          width: '27px',
                          height: '27px',
                          backgroundColor: '#E5E7EB',
                          border: '1px solid #FFFFFF',
                          borderRadius: '13.5px',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginLeft: idx > 0 ? '-8px' : '0'
                        }}
                        title={member.user.name}
                      >
                        <span 
                          style={{
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '10px',
                            lineHeight: '1.21',
                            letterSpacing: '2%',
                            textTransform: 'uppercase',
                            color: '#0F0F0F'
                          }}
                        >
                          {getInitials(member.user.name)}
                        </span>
                      </div>
                    ))}
                    {otherMembers.length > 3 && (
                      <div 
                        style={{
                          width: '27px',
                          height: '27px',
                          backgroundColor: '#E5E7EB',
                          border: '1px solid #FFFFFF',
                          borderRadius: '13.5px',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginLeft: '-8px'
                        }}
                        title={`+${otherMembers.length - 3} autres membres`}
                      >
                        <span 
                          style={{
                            fontFamily: 'Inter',
                            fontWeight: 400,
                            fontSize: '10px',
                            lineHeight: '1.21',
                            color: '#0F0F0F'
                          }}
                        >
                          +{otherMembers.length - 3}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
          })}
        </div>
        )}
      </main>
        </div>
      </div>

      {/* Footer Component */}
      <Footer />
    </div>
  );
}
