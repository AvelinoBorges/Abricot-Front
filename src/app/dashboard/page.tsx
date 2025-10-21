/**
 * Dashboard - Design exato do Figma
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CreateProjectModal, TaskItemCard, KanbanColumn } from '@/components/ui';

function DashboardPageContent() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [activeView, setActiveView] = useState('list');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksStats, setTasksStats] = useState({ total: 0, todo: 0, inProgress: 0, done: 0 });
  const [searchTerm, setSearchTerm] = useState('');

  // Fonction pour visualiser la tâche (redirige vers la page du projet)
  const handleViewTask = (taskId: number, projectId?: string) => {



    
    if (projectId) {

      router.push(`/projects/${projectId}`);
    } else {
      alert('Cette tâche n\'est pas associée à un projet');
    }
  };

  // Vérifier l'authentification
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {

      router.push('/auth/login');
      return;
    }
  }, [isAuthenticated, isLoading, router]);

  // Récupérer les tâches depuis le backend
  useEffect(() => {
    const fetchTasks = async () => {
      if (!isAuthenticated) return;

      try {

        const response = await fetch('/api/tasks');
        const data = await response.json();

        if (data.success && data.data) {


          
          // Mapper les tâches du backend vers le format du dashboard
          const mappedTasks = data.data.tasks.map((task: any) => ({
            id: task.id,
            title: task.title || task.name || 'Sem título',
            description: task.description || 'Sans description',
            project: task.projectName || 'Sans projet',
            projectId: task.projectId,  // IMPORTANT: ID du projet pour la redirection
            date: task.dueDate ? new Date(task.dueDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : 'Sans date',
            comments: task.commentsCount || 0,
            status: task.status,
            statusColor: task.status === 'TODO' || task.status === 'A_FAIRE' ? 'red' :
                         task.status === 'IN_PROGRESS' || task.status === 'EN_COURS' ? 'orange' : 'green'
          }));

          setTasks(mappedTasks);
          setTasksStats({
            total: data.data.stats.total,
            todo: data.data.stats.byStatus.todo,
            inProgress: data.data.stats.byStatus.inProgress,
            done: data.data.stats.byStatus.done
          });
        } else {
          setTasks([]);
        }
      } catch (error) {
        // Garder vide en cas d'erreur
        setTasks([]);
      }
    };

    fetchTasks();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  // Filtrar tasks por status para as colunas Kanban
  const todoTasks = tasks.filter(t => t.statusColor === 'red');
  const inProgressTasks = tasks.filter(t => t.statusColor === 'orange');
  const doneTasks = tasks.filter(t => t.statusColor === 'green');

  // Filtrar tasks pela pesquisa
  const filteredTasks = tasks.filter(task => {
    if (!searchTerm) return true;
    
    const search = searchTerm.toLowerCase();
    return (
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      task.project.toLowerCase().includes(search)
    );
  });

  // Aplicar filtro de pesquisa nas colunas Kanban
  const filteredTodoTasks = filteredTasks.filter(t => t.statusColor === 'red');
  const filteredInProgressTasks = filteredTasks.filter(t => t.statusColor === 'orange');
  const filteredDoneTasks = filteredTasks.filter(t => t.statusColor === 'green');

  return (
    <div 
      className="min-h-screen w-full bg-gray-50 flex flex-col"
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
            className="dashboard-main"
            style={{
              flex: 1,
              padding: '66px 96px'
            }}
          >
        {/* Title Section with Button */}
        <div 
          className="dashboard-header"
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
            className="dashboard-title"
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
              Tableau de bord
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
              Bonjour {user?.name || 'Utilisateur'}, voici un aperçu de vos projets et tâches
            </p>
          </div>

          {/* Create Project Button */}
          <button 
            className="dashboard-create-btn"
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
          onSubmit={() => {

            // Ici vous pouvez ajouter la logique pour mettre à jour la liste
          }}
        />

        {/* View Toggle Chips */}
        <div 
          className="dashboard-view-toggle"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '40px'
          }}
        >
          {/* Liste Chip */}
          <button
            onClick={() => setActiveView('list')}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 ${
              activeView === 'list' ? 'bg-orange-100' : 'bg-white'
            }`}
            style={{
              backgroundColor: activeView === 'list' ? '#FFE8D9' : '#FFFFFF',
              borderRadius: '8px',
              padding: '14px 16px'
            }}
          >
            <Image
              src="/images/icons/list-icon.svg"
              alt="Liste"
              width={16}
              height={16}
            />
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '1.21',
                color: '#D3590B'
              }}
            >
              Liste
            </span>
          </button>

          {/* Kanban Chip */}
          <button
            onClick={() => setActiveView('kanban')}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 ${
              activeView === 'kanban' ? 'bg-orange-100' : 'bg-white'
            }`}
            style={{
              backgroundColor: activeView === 'kanban' ? '#FFE8D9' : '#FFFFFF',
              borderRadius: '8px',
              padding: '14px 16px'
            }}
          >
            <Image
              src="/images/icons/kanban-icon.svg"
              alt="Kanban"
              width={15}
              height={17}
            />
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '1.21',
                color: '#D3590B'
              }}
            >
              Kanban
            </span>
          </button>
        </div>

        {/* Tasks Section - Lista */}
        {activeView === 'list' && (
          <div 
            className="dashboard-list-view"
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '10px',
              padding: '40px 59px',
              display: 'flex',
              flexDirection: 'column',
              gap: '41px'
            }}
          >
            {/* Header with Search */}
            <div 
              className="dashboard-list-header"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '41px'
              }}
            >
              <div 
                className="dashboard-list-title"
                style={{
                  width: '190px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <h2 
                  style={{
                    fontFamily: 'Manrope',
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '1.366',
                    color: '#1F1F1F'
                  }}
                >
                  Mes tâches assignées
                </h2>
                <p 
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '1.21',
                    color: '#6B7280'
                  }}
                >
                  Par ordre de priorité
                </p>
              </div>

              {/* Search */}
              <div 
                className="dashboard-search"
                style={{
                  width: '357px',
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
                    lineHeight: '1.21',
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

            {/* Tasks List */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '17px'
              }}
            >
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <TaskItemCard 
                    key={task.id} 
                    task={task} 
                    layout="horizontal"
                    onViewTask={handleViewTask}
                  />
                ))
              ) : (
                <div 
                  style={{
                    padding: '40px',
                    textAlign: 'center',
                    color: '#6B7280',
                    fontFamily: 'Inter',
                    fontSize: '16px'
                  }}
                >
                  {searchTerm ? 'Aucune tâche trouvée pour votre recherche' : 'Aucune tâche disponible'}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tasks Section - Kanban */}
        {activeView === 'kanban' && (
          <div 
            className="dashboard-kanban-view"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: '22px'
            }}
          >
            {/* Coluna 1: À faire */}
            <KanbanColumn 
              title="À faire"
              count={searchTerm ? filteredTodoTasks.length : tasksStats.todo}
              tasks={filteredTodoTasks}
              statusType="todo"
              onViewTask={handleViewTask}
            />

            {/* Coluna 2: En cours */}
            <KanbanColumn 
              title="En cours"
              count={searchTerm ? filteredInProgressTasks.length : tasksStats.inProgress}
              tasks={filteredInProgressTasks}
              statusType="inProgress"
              onViewTask={handleViewTask}
            />

            {/* Coluna 3: Terminées */}
            <KanbanColumn 
              title="Terminées"
              count={searchTerm ? filteredDoneTasks.length : tasksStats.done}
              tasks={filteredDoneTasks}
              statusType="done"
              onViewTask={handleViewTask}
            />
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

export default function DashboardPage() {
  return <DashboardPageContent />;
}
