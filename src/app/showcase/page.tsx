/**
 * Page de démonstration des composants UI
 * Utilisée pour tester et valider le design system
 */

import React from 'react';
import { 
  Button, 
  IconButton, 
  Input, 
  Textarea, 
  Select, 
  Logo, 
  LogoWithText, 
  Tag, 
  StatusTag, 
  PriorityTag, 
  TagGroup, 
  Badge, 
  Card, 
  CardHeader, 
  CardContent, 
  CardFooter, 
  ProjectCard, 
  TaskCard 
} from '@/components/ui';

export default function ComponentShowcase() {
  return (
    <div className="min-h-screen bg-neutral-50 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-h1 text-neutral-950 mb-4">
            Design System Abricot
          </h1>
          <p className="text-body-l text-neutral-600">
            Showcase des composants UI basés sur le design Figma
          </p>
        </div>

        {/* Logos */}
        <section className="space-y-6">
          <h2 className="text-h4 text-neutral-950">Logos</h2>
          <div className="bg-neutral-white p-6 rounded-md border border-neutral-200">
            <div className="flex items-center gap-8 flex-wrap">
              <Logo variant="icon" size="sm" />
              <Logo variant="icon" size="md" />
              <Logo variant="icon" size="lg" />
              <Logo variant="icon" size="xl" />
            </div>
            <div className="mt-6 flex items-center gap-8 flex-wrap">
              <LogoWithText size="sm" />
              <LogoWithText size="md" />
              <LogoWithText size="lg" />
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="text-h4 text-neutral-950">Boutons</h2>
          <div className="bg-neutral-white p-6 rounded-md border border-neutral-200">
            <div className="space-y-4">
              <div className="flex items-center gap-4 flex-wrap">
                <Button variant="primary" size="sm">Primaire Small</Button>
                <Button variant="primary" size="md">Primaire Medium</Button>
                <Button variant="primary" size="lg">Primaire Large</Button>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <Button variant="secondary">Secondaire</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <Button isLoading>Chargement...</Button>
                <Button disabled>Désactivé</Button>
                <Button leftIcon={<span>+</span>}>Avec icône</Button>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <IconButton 
                  icon={<span>⚙️</span>} 
                  aria-label="Paramètres" 
                  size="sm" 
                />
                <IconButton 
                  icon={<span>❤️</span>} 
                  aria-label="Favoris" 
                  size="md" 
                />
                <IconButton 
                  icon={<span>🗑️</span>} 
                  aria-label="Supprimer" 
                  size="lg" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* Form Elements */}
        <section className="space-y-6">
          <h2 className="text-h4 text-neutral-950">Formulaires</h2>
          <div className="bg-neutral-white p-6 rounded-md border border-neutral-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Nom du projet"
                placeholder="Entrez le nom du projet"
                helper="Le nom doit être unique"
              />
              <Input
                label="Email"
                type="email"
                placeholder="votre@email.com"
                error="Format d'email invalide"
              />
              <Textarea
                label="Description"
                placeholder="Décrivez votre projet..."
                rows={3}
              />
              <Select
                label="Statut"
                placeholder="Sélectionner un statut"
                options={[
                  { value: 'actif', label: 'Actif' },
                  { value: 'termine', label: 'Terminé' },
                  { value: 'pause', label: 'En pause' },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Tags & Badges */}
        <section className="space-y-6">
          <h2 className="text-h4 text-neutral-950">Tags et Badges</h2>
          <div className="bg-neutral-white p-6 rounded-md border border-neutral-200">
            <div className="space-y-6">
              <div>
                <h3 className="text-body-m font-medium mb-3">Tags</h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <Tag variant="primary">Primaire</Tag>
                  <Tag variant="neutral">Neutre</Tag>
                  <Tag variant="success">Succès</Tag>
                  <Tag variant="warning">Attention</Tag>
                  <Tag variant="error">Erreur</Tag>
                  <Tag variant="info">Info</Tag>
                </div>
              </div>
              
              <div>
                <h3 className="text-body-m font-medium mb-3">Statuts</h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <StatusTag status="A_FAIRE" />
                  <StatusTag status="EN_COURS" />
                  <StatusTag status="TERMINE" />
                  <StatusTag status="EN_ATTENTE" />
                </div>
              </div>
              
              <div>
                <h3 className="text-body-m font-medium mb-3">Priorités</h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <PriorityTag priority="BASSE" />
                  <PriorityTag priority="MOYENNE" />
                  <PriorityTag priority="HAUTE" />
                  <PriorityTag priority="URGENTE" />
                </div>
              </div>
              
              <div>
                <h3 className="text-body-m font-medium mb-3">Badges</h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <Badge count={5} />
                  <Badge count={99} />
                  <Badge count={150} max={99} />
                  <Badge dot />
                  <Badge variant="success" count={3} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="space-y-6">
          <h2 className="text-h4 text-neutral-950">Cartes</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProjectCard
                title="Site Web E-commerce"
                description="Développement d'une plateforme de vente en ligne avec paiement intégré"
                status="ACTIF"
                tasksCount={12}
                progress={75}
                dueDate="15 Déc 2024"
              />
              
              <ProjectCard
                title="Application Mobile"
                description="App iOS/Android pour la gestion des commandes"
                status="EN_PAUSE"
                tasksCount={8}
                progress={45}
                dueDate="20 Jan 2025"
              />
              
              <ProjectCard
                title="Migration Backend"
                description="Migration vers une architecture microservices"
                status="TERMINE"
                tasksCount={15}
                progress={100}
                dueDate="30 Nov 2024"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TaskCard
                title="Intégrer l'API de paiement"
                description="Mettre en place Stripe pour les transactions sécurisées"
                status="EN_COURS"
                priority="HAUTE"
                assignee="Marie Dupont"
                dueDate="10 Déc 2024"
                tags={["Backend", "API", "Paiement"]}
              />
              
              <TaskCard
                title="Tests unitaires composants React"
                description="Ajouter une couverture de tests pour tous les composants UI"
                status="A_FAIRE"
                priority="MOYENNE"
                assignee="Jean Martin"
                dueDate="18 Déc 2024"
                tags={["Frontend", "Tests", "React"]}
              />
            </div>
          </div>
        </section>

        {/* Card Variants */}
        <section className="space-y-6">
          <h2 className="text-h4 text-neutral-950">Variantes de Cartes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="default">
              <CardHeader title="Carte par défaut" />
              <CardContent>
                <p className="text-body-s">Avec bordure et ombre.</p>
              </CardContent>
            </Card>
            
            <Card variant="outlined">
              <CardHeader title="Carte outline" />
              <CardContent>
                <p className="text-body-s">Avec bordure uniquement.</p>
              </CardContent>
            </Card>
            
            <Card variant="elevated">
              <CardHeader title="Carte élevée" />
              <CardContent>
                <p className="text-body-s">Avec ombre prononcée.</p>
              </CardContent>
            </Card>
            
            <Card variant="flat">
              <CardHeader title="Carte plate" />
              <CardContent>
                <p className="text-body-s">Sans bordure ni ombre.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
