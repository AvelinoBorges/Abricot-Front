/**
 * Page des fonctionnalités IA
 */

import { Layout, PageContainer, Section } from '@/components/layout';
import { Button, Card, CardContent, Input, TaskCard, Tag } from '@/components/ui';

export default function AIPage() {
  return (
    <Layout
      pageTitle="Assistant IA"
      pageSubtitle="Optimisez vos projets grâce à l'intelligence artificielle"
      headerActions={
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">
            Historique IA
          </Button>
          <Button variant="primary" size="sm">
            Nouvelle session
          </Button>
        </div>
      }
    >
      <PageContainer>
        {/* Chat IA */}
        <Section spacing="lg">
          <Card variant="outlined" padding="lg" className="bg-gradient-to-br from-brand-light-orange to-white">
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-main-orange rounded-full flex items-center justify-center">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <h2 className="text-h4 font-semibold text-neutral-950">Assistant IA Abricot</h2>
                  <p className="text-body-s text-neutral-700">Posez-moi vos questions sur vos projets et tâches</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {/* Message de l'IA */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-brand-main-orange rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">🤖</span>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm flex-1">
                    <p className="text-sm text-neutral-950">
                      Bonjour ! Je suis votre assistant IA. Je peux vous aider à :
                    </p>
                    <ul className="mt-3 space-y-1 text-sm text-neutral-700">
                      <li>• Générer des tâches automatiquement pour vos projets</li>
                      <li>• Optimiser la répartition des charges de travail</li>
                      <li>• Analyser vos performances et donner des recommandations</li>
                      <li>• Planifier intelligemment vos échéances</li>
                    </ul>
                  </div>
                </div>

                {/* Message utilisateur exemple */}
                <div className="flex gap-3 justify-end">
                  <div className="bg-brand-main-orange rounded-lg p-4 text-white max-w-md">
                    <p className="text-sm">
                      Peux-tu m'aider à créer les tâches pour le projet "Refonte site web" ?
                    </p>
                  </div>
                  <div className="w-8 h-8 bg-neutral-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm text-white">👤</span>
                  </div>
                </div>

                {/* Réponse IA avec suggestions */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-brand-main-orange rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">🤖</span>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm flex-1">
                    <p className="text-sm text-neutral-950 mb-3">
                      Bien sûr ! Basé sur votre projet "Refonte site web", je suggère ces tâches prioritaires :
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between p-2 bg-neutral-50 rounded">
                        <span className="text-xs text-neutral-950">Audit UX de l'existant</span>
                        <Button variant="primary" size="sm">Créer</Button>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-neutral-50 rounded">
                        <span className="text-xs text-neutral-950">Wireframes nouvelles pages</span>
                        <Button variant="primary" size="sm">Créer</Button>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-neutral-50 rounded">
                        <span className="text-xs text-neutral-950">Setup environnement React</span>
                        <Button variant="primary" size="sm">Créer</Button>
                      </div>
                    </div>
                    
                    <Button variant="primary" size="sm">
                      Créer toutes les tâches
                    </Button>
                  </div>
                </div>
              </div>

              {/* Zone de saisie */}
              <div className="flex gap-3">
                <Input
                  placeholder="Tapez votre question ici..."
                  className="flex-1"
                />
                <Button variant="primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </Button>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Fonctionnalités IA */}
        <Section 
          title="Fonctionnalités IA disponibles" 
          subtitle="Découvrez tout ce que l'IA peut faire pour vous"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Génération de tâches */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <span className="text-lg">✨</span>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-950">Génération de tâches</h3>
                </div>
                
                <p className="text-sm text-neutral-700 mb-4">
                  L'IA analyse vos projets et génère automatiquement des tâches détaillées 
                  avec estimations de temps et assignations suggérées.
                </p>
                
                <div className="space-y-2 mb-4">
                  <Tag variant="info" size="sm">Analyse automatique</Tag>
                  <Tag variant="success" size="sm">Estimations précises</Tag>
                  <Tag variant="warning" size="sm">Assignations intelligentes</Tag>
                </div>
                
                <Button variant="secondary" size="sm" className="w-full">
                  Essayer maintenant
                </Button>
              </CardContent>
            </Card>

            {/* Optimisation planning */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <span className="text-lg">📅</span>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-950">Optimisation planning</h3>
                </div>
                
                <p className="text-sm text-neutral-700 mb-4">
                  L'IA réorganise votre planning pour maximiser la productivité en tenant compte 
                  des contraintes et des disponibilités de l'équipe.
                </p>
                
                <div className="space-y-2 mb-4">
                  <Tag variant="info" size="sm">Évite les conflits</Tag>
                  <Tag variant="success" size="sm">Maximise l'efficacité</Tag>
                  <Tag variant="warning" size="sm">Respect des deadlines</Tag>
                </div>
                
                <Button variant="secondary" size="sm" className="w-full">
                  Optimiser planning
                </Button>
              </CardContent>
            </Card>

            {/* Analyse de performance */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <span className="text-lg">📊</span>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-950">Analyse performance</h3>
                </div>
                
                <p className="text-sm text-neutral-700 mb-4">
                  Obtenez des insights détaillés sur les performances de l'équipe avec 
                  des recommandations personnalisées d'amélioration.
                </p>
                
                <div className="space-y-2 mb-4">
                  <Tag variant="info" size="sm">Métriques avancées</Tag>
                  <Tag variant="success" size="sm">Recommandations</Tag>
                  <Tag variant="warning" size="sm">Prédictions</Tag>
                </div>
                
                <Button variant="secondary" size="sm" className="w-full">
                  Voir l'analyse
                </Button>
              </CardContent>
            </Card>

            {/* Détection de risques */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <span className="text-lg">⚠️</span>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-950">Détection de risques</h3>
                </div>
                
                <p className="text-sm text-neutral-700 mb-4">
                  L'IA identifie proactivement les risques potentiels sur vos projets 
                  et propose des solutions préventives.
                </p>
                
                <div className="space-y-2 mb-4">
                  <Tag variant="error" size="sm">Alertes précoces</Tag>
                  <Tag variant="warning" size="sm">Solutions automatiques</Tag>
                  <Tag variant="info" size="sm">Prévention</Tag>
                </div>
                
                <Button variant="secondary" size="sm" className="w-full">
                  Scanner les risques
                </Button>
              </CardContent>
            </Card>

            {/* Suggestions d'amélioration */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <span className="text-lg">💡</span>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-950">Suggestions d'amélioration</h3>
                </div>
                
                <p className="text-sm text-neutral-700 mb-4">
                  Recevez des suggestions personnalisées pour améliorer vos processus 
                  et augmenter l'efficacité de votre équipe.
                </p>
                
                <div className="space-y-2 mb-4">
                  <Tag variant="success" size="sm">Optimisations process</Tag>
                  <Tag variant="info" size="sm">Bonnes pratiques</Tag>
                  <Tag variant="warning" size="sm">Gains de temps</Tag>
                </div>
                
                <Button variant="secondary" size="sm" className="w-full">
                  Voir suggestions
                </Button>
              </CardContent>
            </Card>

            {/* Automatisation */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <span className="text-lg">🔄</span>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-950">Automatisation</h3>
                </div>
                
                <p className="text-sm text-neutral-700 mb-4">
                  Automatisez les tâches répétitives comme les rappels, les mises à jour 
                  de statut et la génération de rapports.
                </p>
                
                <div className="space-y-2 mb-4">
                  <Tag variant="success" size="sm">Tâches répétitives</Tag>
                  <Tag variant="info" size="sm">Rappels automatiques</Tag>
                  <Tag variant="warning" size="sm">Rapports auto</Tag>
                </div>
                
                <Button variant="secondary" size="sm" className="w-full">
                  Configurer
                </Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Tâches générées par IA récemment */}
        <Section 
          title="Dernières tâches générées par IA" 
          subtitle="Tâches créées automatiquement basées sur vos projets"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <TaskCard
              title="Audit accessibilité WCAG"
              description="Analyse automatique des standards d'accessibilité sur l'interface existante"
              status="A_FAIRE"
              priority="MOYENNE"
              assignee="Marie"
              dueDate="2024-11-15"
              tags={["IA Generated", "UX", "Accessibilité"]}
            />

            <TaskCard
              title="Tests de charge API"
              description="Mise en place automatique des tests de performance pour les nouveaux endpoints"
              status="A_FAIRE"
              priority="HAUTE"
              assignee="Marc"
              dueDate="2024-11-12"
              tags={["IA Generated", "Performance", "Tests"]}
            />

            <TaskCard
              title="Documentation API REST"
              description="Génération automatique de la documentation basée sur les commentaires de code"
              status="EN_COURS"
              priority="BASSE"
              assignee="Alex"
              dueDate="2024-11-18"
              tags={["IA Generated", "Documentation", "API"]}
            />
          </div>
        </Section>

        {/* Configuration IA */}
        <Section 
          title="Configuration de l'IA" 
          subtitle="Personnalisez le comportement de votre assistant"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card variant="outlined" padding="lg">
              <CardContent>
                <h3 className="text-h6 font-semibold text-neutral-950 mb-4">Préférences de génération</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-neutral-950 block mb-2">
                      Niveau de détail des tâches
                    </label>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">Basique</Button>
                      <Button variant="primary" size="sm">Détaillé</Button>
                      <Button variant="ghost" size="sm">Expert</Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-neutral-950 block mb-2">
                      Fréquence des suggestions
                    </label>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">Quotidienne</Button>
                      <Button variant="primary" size="sm">Hebdomadaire</Button>
                      <Button variant="ghost" size="sm">Mensuelle</Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-neutral-950 block mb-2">
                      Domaines d'expertise
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <Tag variant="success" size="sm">Développement</Tag>
                      <Tag variant="info" size="sm">Design</Tag>
                      <Tag variant="warning" size="sm">Marketing</Tag>
                      <Tag variant="neutral" size="sm">+ Ajouter</Tag>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardContent>
                <h3 className="text-h6 font-semibold text-neutral-950 mb-4">Automatisations actives</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-neutral-950">Rappels automatiques</p>
                      <p className="text-xs text-neutral-600">Notifications 24h avant échéance</p>
                    </div>
                    <div className="w-10 h-6 bg-system-success-green rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-neutral-950">Répartition intelligente</p>
                      <p className="text-xs text-neutral-600">Distribution automatique des tâches</p>
                    </div>
                    <div className="w-10 h-6 bg-system-success-green rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-neutral-950">Rapports hebdomadaires</p>
                      <p className="text-xs text-neutral-600">Génération automatique tous les lundis</p>
                    </div>
                    <div className="w-10 h-6 bg-neutral-300 rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Call to action */}
        <Section>
          <Card variant="default" className="bg-gradient-to-r from-brand-light-orange to-brand-main-orange border-0">
            <CardContent>
              <div className="text-center text-neutral-950">
                <h3 className="text-h4 font-semibold mb-4">🚀 Prêt à booster votre productivité ?</h3>
                <p className="text-body-m mb-6">
                  L'IA Abricot peut transformer votre façon de gérer les projets. 
                  Commencez dès aujourd'hui et découvrez tout son potentiel.
                </p>
                <div className="flex justify-center gap-4">
                  <Button variant="primary" size="lg">
                    Activer toutes les fonctions IA
                  </Button>
                  <Button variant="ghost" size="lg" className="text-neutral-800 hover:bg-white hover:bg-opacity-20">
                    En savoir plus
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>
      </PageContainer>
    </Layout>
  );
}
