/**
 * Page de gestion des tâches avancée
 * Interface complète pour créer, visualiser et gérer les tâches
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, PageContainer, Section } from '@/components/layout';
import { Button, Card, CardContent, Input } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { Task, TaskFilters, TaskViewMode, TaskStatus, Priority } from '@/types/task';
import {
  PlusIcon,
  FunnelIcon,
  ListBulletIcon,
  ViewColumnsIcon,
  MagnifyingGlassIcon,
  CalendarIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

function TasksPageContent() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  
  // State pour les tâches
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [viewMode, setViewMode] = useState<TaskViewMode>('list');
  const [showFilters, setShowFilters] = useState(false);
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  
  // State pour les filtres
  const [filters, setFilters] = useState<TaskFilters>({
    search: '',
    status: [],
    priority: [],
    assignedTo: []
  });

  // Vérifier l'authentification
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
      return;
    }
  }, [isAuthenticated, isLoading, router]);

  // Données simulées pour les tâches
  useEffect(() => {
    if (isAuthenticated) {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Implémenter l\'authentification',
          description: 'Créer le système de connexion avec JWT et gestion des sessions',
          status: 'COMPLETED',
          priority: 'HIGH',
          projectId: '1',
          assignedTo: 'alice@example.com',
          createdBy: 'alice@example.com',
          dueDate: '2024-10-20',
          startDate: '2024-10-01',
          completedDate: '2024-10-15',
          estimatedHours: 16,
          actualHours: 14,
          progress: 100,
          tags: ['Backend', 'Security', 'API'],
          attachments: [],
          comments: [],
          subtasks: [
            { id: '1-1', title: 'Setup JWT library', completed: true, createdAt: '2024-10-01', updatedAt: '2024-10-02' },
            { id: '1-2', title: 'Create login endpoint', completed: true, createdAt: '2024-10-01', updatedAt: '2024-10-03' },
            { id: '1-3', title: 'Implement middleware', completed: true, createdAt: '2024-10-01', updatedAt: '2024-10-05' }
          ],
          dependencies: [],
          createdAt: '2024-10-01',
          updatedAt: '2024-10-15'
        },
        {
          id: '2',
          title: 'Design du dashboard',
          description: 'Créer les maquettes et prototypes pour le tableau de bord principal',
          status: 'IN_PROGRESS',
          priority: 'MEDIUM',
          projectId: '1',
          assignedTo: 'bob@example.com',
          createdBy: 'alice@example.com',
          dueDate: '2024-10-25',
          startDate: '2024-10-10',
          estimatedHours: 24,
          actualHours: 12,
          progress: 60,
          tags: ['UI/UX', 'Design', 'Frontend'],
          attachments: [],
          comments: [],
          subtasks: [
            { id: '2-1', title: 'Recherche utilisateur', completed: true, createdAt: '2024-10-10', updatedAt: '2024-10-12' },
            { id: '2-2', title: 'Wireframes', completed: true, createdAt: '2024-10-10', updatedAt: '2024-10-14' },
            { id: '2-3', title: 'Prototypes haute fidélité', completed: false, createdAt: '2024-10-10', updatedAt: '2024-10-14' }
          ],
          dependencies: ['1'],
          createdAt: '2024-10-10',
          updatedAt: '2024-10-15'
        },
        {
          id: '3',
          title: 'Tests unitaires API',
          description: 'Écrire les tests pour tous les endpoints de l\'API',
          status: 'TODO',
          priority: 'HIGH',
          projectId: '1',
          assignedTo: 'charlie@example.com',
          createdBy: 'alice@example.com',
          dueDate: '2024-10-30',
          estimatedHours: 20,
          progress: 0,
          tags: ['Testing', 'Backend', 'QA'],
          attachments: [],
          comments: [],
          subtasks: [],
          dependencies: ['1'],
          createdAt: '2024-10-12',
          updatedAt: '2024-10-12'
        },
        {
          id: '4',
          title: 'Optimisation des performances',
          description: 'Analyser et optimiser les temps de chargement de l\'application',
          status: 'IN_REVIEW',
          priority: 'MEDIUM',
          projectId: '2',
          assignedTo: 'diana@example.com',
          createdBy: 'alice@example.com',
          dueDate: '2024-11-05',
          startDate: '2024-10-08',
          estimatedHours: 32,
          actualHours: 28,
          progress: 90,
          tags: ['Performance', 'Frontend', 'Backend'],
          attachments: [],
          comments: [],
          subtasks: [
            { id: '4-1', title: 'Audit performance', completed: true, createdAt: '2024-10-08', updatedAt: '2024-10-10' },
            { id: '4-2', title: 'Optimisation images', completed: true, createdAt: '2024-10-08', updatedAt: '2024-10-12' },
            { id: '4-3', title: 'Code splitting', completed: false, createdAt: '2024-10-08', updatedAt: '2024-10-14' }
          ],
          dependencies: [],
          createdAt: '2024-10-08',
          updatedAt: '2024-10-14'
        },
        {
          id: '5',
          title: 'Documentation technique',
          description: 'Rédiger la documentation complète de l\'API et des composants',
          status: 'BLOCKED',
          priority: 'LOW',
          projectId: '1',
          assignedTo: 'bob@example.com',
          createdBy: 'alice@example.com',
          dueDate: '2024-11-10',
          estimatedHours: 16,
          progress: 25,
          tags: ['Documentation', 'API'],
          attachments: [],
          comments: [],
          subtasks: [],
          dependencies: ['1', '3'],
          createdAt: '2024-10-05',
          updatedAt: '2024-10-12',
          isBlocked: true,
          blockedReason: 'En attente de la finalisation des tests'
        }
      ];
      
      setTasks(mockTasks);
      setFilteredTasks(mockTasks);
    }
  }, [isAuthenticated]);

  // Appliquer les filtres
  useEffect(() => {
    let filtered = [...tasks];

    if (filters.search) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(filters.search!.toLowerCase()) ||
        task.description?.toLowerCase().includes(filters.search!.toLowerCase()) ||
        task.tags.some(tag => tag.toLowerCase().includes(filters.search!.toLowerCase()))
      );
    }

    if (filters.status && filters.status.length > 0) {
      filtered = filtered.filter(task => filters.status!.includes(task.status));
    }

    if (filters.priority && filters.priority.length > 0) {
      filtered = filtered.filter(task => filters.priority!.includes(task.priority));
    }

    if (filters.assignedTo && filters.assignedTo.length > 0) {
      filtered = filtered.filter(task => 
        task.assignedTo && filters.assignedTo!.includes(task.assignedTo)
      );
    }

    setFilteredTasks(filtered);
  }, [tasks, filters]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'TODO': return 'bg-gray-100 text-gray-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'IN_REVIEW': return 'bg-purple-100 text-purple-800';
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'BLOCKED': return 'bg-red-100 text-red-800';
      case 'CANCELLED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'LOW': return 'bg-gray-100 text-gray-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'URGENT': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircleIcon className="h-4 w-4 text-green-600" />;
      case 'BLOCKED': return <ExclamationTriangleIcon className="h-4 w-4 text-red-600" />;
      case 'IN_PROGRESS': return <ClockIcon className="h-4 w-4 text-blue-600" />;
      default: return <div className="h-4 w-4 rounded-full border-2 border-gray-300" />;
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Layout>
      <PageContainer>
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-neutral-950">Tâches</h1>
            <p className="text-neutral-600 mt-2">
              Gérez et suivez toutes vos tâches et assignations
            </p>
          </div>
          
          <Button
            onClick={() => setIsCreatingTask(true)}
            className="flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Nouvelle Tâche</span>
          </Button>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">Total</p>
                  <p className="text-2xl font-bold">{tasks.length}</p>
                </div>
                <ChartBarIcon className="h-8 w-8 text-neutral-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">En cours</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {tasks.filter(t => t.status === 'IN_PROGRESS').length}
                  </p>
                </div>
                <ClockIcon className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">Terminées</p>
                  <p className="text-2xl font-bold text-green-600">
                    {tasks.filter(t => t.status === 'COMPLETED').length}
                  </p>
                </div>
                <CheckCircleIcon className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600">Bloquées</p>
                  <p className="text-2xl font-bold text-red-600">
                    {tasks.filter(t => t.status === 'BLOCKED').length}
                  </p>
                </div>
                <ExclamationTriangleIcon className="h-8 w-8 text-red-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Barre d'outils */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <Input
              placeholder="Rechercher des tâches..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="pl-10"
            />
          </div>

          <div className="flex items-center space-x-3">
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2"
            >
              <FunnelIcon className="h-5 w-5" />
              <span>Filtres</span>
            </Button>

            <div className="flex items-center bg-neutral-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
              >
                <ListBulletIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('board')}
                className={`p-2 rounded ${viewMode === 'board' ? 'bg-white shadow' : ''}`}
              >
                <ViewColumnsIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Panneau de filtres */}
        {showFilters && (
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Status
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="">Tous les status</option>
                    <option value="TODO">À faire</option>
                    <option value="IN_PROGRESS">En cours</option>
                    <option value="IN_REVIEW">En révision</option>
                    <option value="COMPLETED">Terminé</option>
                    <option value="BLOCKED">Bloqué</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Priorité
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="">Toutes les priorités</option>
                    <option value="LOW">Faible</option>
                    <option value="MEDIUM">Moyenne</option>
                    <option value="HIGH">Haute</option>
                    <option value="URGENT">Urgente</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Assigné à
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="">Tous</option>
                    <option value="alice@example.com">Alice Martin</option>
                    <option value="bob@example.com">Bob Dupont</option>
                    <option value="charlie@example.com">Charlie Brown</option>
                    <option value="diana@example.com">Diana Prince</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Tags
                  </label>
                  <Input placeholder="Frontend, Backend..." />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Liste des tâches */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <Card 
              key={task.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => router.push(`/tasks/${task.id}`)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Status icon */}
                    <div className="mt-1">
                      {getStatusIcon(task.status)}
                    </div>
                    
                    <div className="flex-1">
                      {/* Title and description */}
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-neutral-950">
                          {task.title}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(task.status)}`}>
                          {task.status}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>
                      
                      {task.description && (
                        <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                      
                      {/* Barre de progression */}
                      {task.progress > 0 && (
                        <div className="mb-3">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-neutral-500">Progression</span>
                            <span className="text-xs font-medium">{task.progress}%</span>
                          </div>
                          <div className="w-full bg-neutral-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-600 h-1.5 rounded-full transition-all"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* Métadonnées */}
                      <div className="flex items-center space-x-4 text-sm text-neutral-500">
                        {task.assignedTo && (
                          <div className="flex items-center space-x-1">
                            <UserIcon className="h-4 w-4" />
                            <span>{task.assignedTo.split('@')[0]}</span>
                          </div>
                        )}
                        
                        {task.dueDate && (
                          <div className="flex items-center space-x-1">
                            <CalendarIcon className="h-4 w-4" />
                            <span>{formatDate(task.dueDate)}</span>
                          </div>
                        )}
                        
                        {task.subtasks.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <CheckCircleIcon className="h-4 w-4" />
                            <span>
                              {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length} sous-tâches
                            </span>
                          </div>
                        )}
                        
                        {task.estimatedHours && (
                          <div className="flex items-center space-x-1">
                            <ClockIcon className="h-4 w-4" />
                            <span>{task.estimatedHours}h estimées</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Tags */}
                      {task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {task.tags.slice(0, 4).map((tag, index) => (
                            <span
                              key={index}
                              className="inline-block bg-neutral-100 text-neutral-700 text-xs px-2 py-1 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                          {task.tags.length > 4 && (
                            <span className="text-xs text-neutral-500">
                              +{task.tags.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                      
                      {/* Blocked reason */}
                      {task.isBlocked && task.blockedReason && (
                        <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded">
                          <p className="text-sm text-red-700">
                            <strong>Bloqué:</strong> {task.blockedReason}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* État vide */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <CheckCircleIcon className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-900 mb-2">
              Aucune tâche trouvée
            </h3>
            <p className="text-neutral-600 mb-4">
              Commencez par créer votre première tâche.
            </p>
            <Button onClick={() => setIsCreatingTask(true)}>
              Créer une tâche
            </Button>
          </div>
        )}
      </PageContainer>
    </Layout>
  );
}

export default function TasksPage() {
  return <TasksPageContent />;
}
