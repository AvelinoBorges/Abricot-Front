/**
 * Page de calendrier
 */

import { Layout, PageContainer, Section } from '@/components/layout';
import { Button, Card, CardContent, TaskCard, Tag } from '@/components/ui';

export default function CalendarPage() {
  return (
    <Layout
      pageTitle="Calendrier"
      pageSubtitle="Planifiez et visualisez vos échéances"
      headerActions={
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">
            Aujourd'hui
          </Button>
          <Button variant="secondary" size="sm">
            Exporter
          </Button>
          <Button variant="primary" size="sm">
            Nouveau événement
          </Button>
        </div>
      }
    >
      <PageContainer>
        {/* Vue d'ensemble des échéances */}
        <Section spacing="lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Aujourd'hui</p>
                    <p className="text-2xl font-bold text-system-error-red mt-1">5</p>
                  </div>
                  <Tag variant="error" size="sm">Urgent</Tag>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Cette semaine</p>
                    <p className="text-2xl font-bold text-system-warning-orange mt-1">12</p>
                  </div>
                  <Tag variant="warning" size="sm">Proches</Tag>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Ce mois</p>
                    <p className="text-2xl font-bold text-brand-main-orange mt-1">28</p>
                  </div>
                  <Tag variant="warning" size="sm">Planifiées</Tag>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">En retard</p>
                    <p className="text-2xl font-bold text-system-error-red mt-1">3</p>
                  </div>
                  <Tag variant="error" size="sm">Retard</Tag>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Navigation du calendrier */}
        <Section spacing="md">
          <Card variant="outlined" padding="md">
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </Button>
                    <Button variant="ghost" size="sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Button>
                  </div>
                  <h2 className="text-h4 font-semibold text-neutral-950">Novembre 2024</h2>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">Jour</Button>
                  <Button variant="primary" size="sm">Semaine</Button>
                  <Button variant="ghost" size="sm">Mois</Button>
                  <Button variant="ghost" size="sm">Année</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Calendrier hebdomadaire */}
        <Section>
          <Card variant="outlined" padding="lg">
            <CardContent>
              {/* En-têtes des jours */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                <div className="text-center py-2">
                  <p className="text-sm font-medium text-neutral-600">Lun</p>
                  <p className="text-lg font-semibold text-neutral-950">4</p>
                </div>
                <div className="text-center py-2">
                  <p className="text-sm font-medium text-neutral-600">Mar</p>
                  <p className="text-lg font-semibold text-neutral-950">5</p>
                </div>
                <div className="text-center py-2">
                  <p className="text-sm font-medium text-neutral-600">Mer</p>
                  <p className="text-lg font-semibold text-neutral-950">6</p>
                </div>
                <div className="text-center py-2">
                  <p className="text-sm font-medium text-neutral-600">Jeu</p>
                  <p className="text-lg font-semibold text-neutral-950">7</p>
                </div>
                <div className="text-center py-2 bg-brand-light-orange rounded-lg">
                  <p className="text-sm font-medium text-brand-dark-orange">Ven</p>
                  <p className="text-lg font-semibold text-brand-dark-orange">8</p>
                </div>
                <div className="text-center py-2">
                  <p className="text-sm font-medium text-neutral-600">Sam</p>
                  <p className="text-lg font-semibold text-neutral-950">9</p>
                </div>
                <div className="text-center py-2">
                  <p className="text-sm font-medium text-neutral-600">Dim</p>
                  <p className="text-lg font-semibold text-neutral-950">10</p>
                </div>
              </div>

              {/* Grille horaire simplifiée */}
              <div className="grid grid-cols-7 gap-2 min-h-96">
                {/* Lundi */}
                <div className="space-y-2">
                  <div className="bg-system-success-green bg-opacity-10 border-l-4 border-system-success-green p-2 rounded">
                    <p className="text-xs font-medium text-system-success-green">09:00</p>
                    <p className="text-sm text-neutral-950">Standup équipe</p>
                  </div>
                  <div className="bg-brand-light-orange border-l-4 border-brand-main-orange p-2 rounded">
                    <p className="text-xs font-medium text-brand-dark-orange">14:00</p>
                    <p className="text-sm text-neutral-950">Review code</p>
                  </div>
                </div>

                {/* Mardi */}
                <div className="space-y-2">
                  <div className="bg-system-info-blue bg-opacity-10 border-l-4 border-system-info-blue p-2 rounded">
                    <p className="text-xs font-medium text-system-info-blue">10:00</p>
                    <p className="text-sm text-neutral-950">Réunion client</p>
                  </div>
                </div>

                {/* Mercredi */}
                <div className="space-y-2">
                  <div className="bg-system-warning-orange bg-opacity-10 border-l-4 border-system-warning-orange p-2 rounded">
                    <p className="text-xs font-medium text-system-warning-orange">11:00</p>
                    <p className="text-sm text-neutral-950">Demo produit</p>
                  </div>
                  <div className="bg-system-error-red bg-opacity-10 border-l-4 border-system-error-red p-2 rounded">
                    <p className="text-xs font-medium text-system-error-red">16:00</p>
                    <p className="text-sm text-neutral-950">Deadline critique</p>
                  </div>
                </div>

                {/* Jeudi */}
                <div className="space-y-2">
                  <div className="bg-brand-light-orange border-l-4 border-brand-main-orange p-2 rounded">
                    <p className="text-xs font-medium text-brand-dark-orange">13:00</p>
                    <p className="text-sm text-neutral-950">Formation React</p>
                  </div>
                </div>

                {/* Vendredi (aujourd'hui) */}
                <div className="space-y-2 bg-brand-light-orange bg-opacity-30 rounded-lg p-1">
                  <div className="bg-system-error-red bg-opacity-10 border-l-4 border-system-error-red p-2 rounded">
                    <p className="text-xs font-medium text-system-error-red">09:00</p>
                    <p className="text-sm text-neutral-950">Bug critique</p>
                  </div>
                  <div className="bg-system-success-green bg-opacity-10 border-l-4 border-system-success-green p-2 rounded">
                    <p className="text-xs font-medium text-system-success-green">15:00</p>
                    <p className="text-sm text-neutral-950">Tests API</p>
                  </div>
                </div>

                {/* Weekend */}
                <div className="opacity-50"></div>
                <div className="opacity-50"></div>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Tâches à échéance proche */}
        <Section 
          title="Échéances imminentes" 
          subtitle="Tâches à terminer dans les prochains jours"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <TaskCard
              title="Correction bug critique"
              description="Résoudre le problème de perte de données lors de la sauvegarde"
              status="EN_COURS"
              priority="HAUTE"
              assignee="Moi"
              dueDate="2024-11-08"
              tags={["Bug", "Critique"]}
              />

            <TaskCard
              title="Révision code pull request"
              description="Examiner les modifications du système d'authentification"
              status="A_FAIRE"
              priority="HAUTE"
              assignee="Moi"
              dueDate="2024-11-09"
              tags={["Review", "Auth"]}
              />

            <TaskCard
              title="Présentation client"
              description="Préparer la démonstration des nouvelles fonctionnalités"
              status="A_FAIRE"
              priority="MOYENNE"
              assignee="Moi"
              dueDate="2024-11-10"
              tags={["Présentation"]}
              />

            <TaskCard
              title="Tests d'intégration"
              description="Finaliser les tests automatisés pour la nouvelle API"
              status="EN_COURS"
              priority="MOYENNE"
              assignee="Sophie"
              dueDate="2024-11-11"
              tags={["Tests", "API"]}
              />

            <TaskCard
              title="Configuration monitoring"
              description="Mettre en place les alertes et tableaux de bord"
              status="A_FAIRE"
              priority="HAUTE"
              assignee="Marc"
              dueDate="2024-11-11"
              tags={["DevOps"]}
              />

            <TaskCard
              title="Documentation API"
              description="Finaliser la documentation des endpoints REST"
              status="EN_COURS"
              priority="BASSE"
              assignee="Marie"
              dueDate="2024-11-12"
              tags={["Doc", "API"]}
              />
          </div>
        </Section>

        {/* Planification IA */}
        <Section>
          <Card variant="default" className="bg-gradient-to-r from-brand-light-orange to-brand-main-orange border-0">
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-neutral-950">
                  <h3 className="text-h5 font-semibold mb-2">📅 Planification intelligente</h3>
                  <p className="text-body-s mb-4">
                    L'IA a détecté une surcharge pour vendredi. Nous suggérons de déplacer 
                    "Tests API" à lundi prochain pour optimiser votre planning.
                  </p>
                  <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm">
                      Appliquer suggestion
                    </Button>
                    <Button variant="ghost" size="sm" className="text-neutral-800 hover:bg-white hover:bg-opacity-20">
                      Optimiser la semaine
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>
      </PageContainer>
    </Layout>
  );
}
