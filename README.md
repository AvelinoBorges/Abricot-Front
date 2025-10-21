# Abricot - Plateforme de Gestion de Projets# Abricot - Plateforme de Gestion de Projets



Une application web moderne de gestion de projets et de tâches permettant aux équipes de collaborer efficacement. Développée avec Next.js 14, TypeScript et une architecture moderne basée sur React.Une application web moderne de gestion de projets et de tâches permettant aux équipes de collaborer efficacement. Développée avec Next.js 14, TypeScript et une architecture moderne basée sur React.



## Table des Matières## Table des Matières



- [Description](#description)- [Description](#description)

- [Fonctionnalités](#fonctionnalités)- [Fonctionnalités](#fonctionnalités)

- [Technologies Utilisées](#technologies-utilisées)- [Technologies Utilisées](#technologies-utilisées)

- [Structure du Projet](#structure-du-projet)- [Structure du Projet](#structure-du-projet)

- [Installation](#installation)- [Installation](#installation)

- [Configuration](#configuration)- [Configuration](#configuration)

- [Utilisation](#utilisation)- [Utilisation](#utilisation)

- [Sécurité](#sécurité)- [Sécurité](#sécurité)

- [Architecture](#architecture)- [Architecture](#architecture)

- [Routes API](#routes-api)- [Routes API](#routes-api)

- [Développement](#développement)- [Développement](#développement)

- [Licence](#licence)- [Licence](#licence)



## Description## Description



Abricot est une plateforme complète de gestion de projets qui permet aux équipes de collaborer, d'organiser les tâches, de suivre les progrès et de générer des rapports. Avec une interface intuitive et des fonctionnalités avancées d'IA, Abricot simplifie le flux de travail de projets de toute taille.Abricot est une plateforme complète de gestion de projets qui permet aux équipes de collaborer, d'organiser les tâches, de suivre les progrès et de générer des rapports. Avec une interface intuitive et des fonctionnalités avancées d'IA, Abricot simplifie le flux de travail de projets de toute taille.



### Objectifs du Projet### Objectifs du Projet



- Faciliter la collaboration entre les membres d'équipe- Faciliter la collaboration entre les membres d'équipe

- Offrir une interface intuitive et moderne- Offrir une interface intuitive et moderne

- Garantir la sécurité des données des utilisateurs- Garantir la sécurité des données des utilisateurs

- Améliorer la productivité avec des outils intelligents- Améliorer la productivité avec des outils intelligents



## Fonctionnalités## Fonctionnalités



### Actuellement Implémentées### Actuellement Implémentées



**1. Authentification et Gestion des Utilisateurs****1. Authentification et Gestion des Utilisateurs**

- Inscription et connexion avec email et mot de passe- Inscription et connexion avec email et mot de passe

- Modification du profil utilisateur (nom, email, mot de passe)- Modification du profil utilisateur (nom, email, mot de passe)

- Système de rôles dynamiques par projet :- Système de rôles dynamiques par projet :

  - Administrateur de projet : droits complets (édition projet, gestion complète des tâches)  - Administrateur de projet : droits complets (édition projet, gestion complète des tâches)

  - Contributeur : création et suppression de tâches uniquement  - Contributeur : création et suppression de tâches uniquement

  - Contrôle d'accès strict aux projets  - Contrôle d'accès strict aux projets



**2. Gestion des Projets****2. Gestion des Projets**

- Création de nouveaux projets avec nom, description et contributeurs- Création de nouveaux projets avec nom, description et contributeurs

- Attribution automatique du rôle d'administrateur au créateur- Attribution automatique du rôle d'administrateur au créateur

- Vue d'ensemble des projets (propriétaire ou contributeur)- Vue d'ensemble des projets (propriétaire ou contributeur)

- Modification et suppression de projets (administrateurs uniquement)- Modification et suppression de projets (administrateurs uniquement)

- Gestion des contributeurs (ajout/retrait)- Gestion des contributeurs (ajout/retrait)

- Liste des membres et leur rôle dans chaque projet- Liste des membres et leur rôle dans chaque projet



**3. Gestion des Tâches****3. Gestion des Tâches**

- Création de tâches complètes :- Création de tâches complètes :

  - Titre et description  - Titre et description

  - Date d'échéance  - Date d'échéance

  - Statut (À faire, En cours, Terminée)  - Statut (À faire, En cours, Terminée)

- Assignation de tâches à un ou plusieurs utilisateurs- Assignation de tâches à un ou plusieurs utilisateurs

- Édition et suppression de tâches (selon les permissions)- Édition et suppression de tâches (selon les permissions)

- Système de commentaires pour la collaboration- Système de commentaires pour la collaboration

- Suivi du statut des tâches en temps réel- Suivi du statut des tâches en temps réel



**4. Génération Automatique de Tâches par IA****4. Génération Automatique de Tâches par IA**

- Interface de saisie de prompt textuel libre- Interface de saisie de prompt textuel libre

- Analyse IA pour générer des tâches pertinentes- Analyse IA pour générer des tâches pertinentes

- Affichage de la liste de tâches générée- Affichage de la liste de tâches générée

- Possibilité de modifier, ajouter ou supprimer avant intégration- Possibilité de modifier, ajouter ou supprimer avant intégration

- Association automatique des tâches au projet actif- Association automatique des tâches au projet actif

- Suggestions intelligentes basées sur le contexte- Suggestions intelligentes basées sur le contexte



**5. Tableau de Bord et Vues****5. Tableau de Bord et Vues**

- **Tableau de bord personnel avec 3 vues** :- **Tableau de bord personnel avec 3 vues** :

  1. Vue liste des tâches assignées (triées par urgence/échéance)  1. Vue liste des tâches assignées (triées par urgence/échéance)

  2. Vue Kanban des tâches du mois par statut (À faire, En cours, Terminée)  2. Vue Kanban des tâches du mois par statut (À faire, En cours, Terminée)

  3. Vue liste des projets avec tâches assignées (triés par urgence)  3. Vue liste des projets avec tâches assignées (triés par urgence)

- **Vue projet** : Liste détaillée de toutes les tâches d'un projet- **Vue projet** : Liste détaillée de toutes les tâches d'un projet

- **Statistiques en temps réel** : Métriques et indicateurs de progression- **Statistiques en temps réel** : Métriques et indicateurs de progression

- Interface responsive et intuitive- Interface responsive et intuitive



**6. Fonctionnalités Additionnelles****6. Fonctionnalités Additionnelles**

- Notifications visuelles (toast) pour les actions utilisateur- Notifications visuelles (toast) pour les actions utilisateur

- Gestion sécurisée des sessions et authentification- Gestion sécurisée des sessions et authentification

- Protection des routes basée sur les rôles- Protection des routes basée sur les rôles

- Interface moderne et responsive (desktop, tablette, mobile)- Interface moderne et responsive (desktop, tablette, mobile)

- Thème cohérent avec Tailwind CSS- Thème cohérent avec Tailwind CSS



### En Développement### En Développement



**Recherche et Filtrage Avancés** (Optionnel)**Recherche et Filtrage Avancés** (Optionnel)

- Recherche globale de projets et tâches- Recherche globale de projets et tâches

- Filtres multiples : par assigné, date d'échéance, statut, priorité, projet- Filtres multiples :

  - Par assigné

## Technologies Utilisées  - Par date d'échéance

  - Par statut

### Frontend  - Par priorité

- **Next.js 14** - Framework React avec App Router et Server Components  - Par projet

- **React 18** - Bibliothèque pour interfaces utilisateur

- **TypeScript** - Typage statique pour JavaScript## Technologies Utilisées

- **Tailwind CSS** - Framework CSS utilitaire pour le design

- **Framer Motion** - Bibliothèque d'animations fluides### Frontend

- **Lucide React** - Bibliothèque d'icônes modernes- **Next.js 14** - Framework React avec App Router et Server Components

- **React 18** - Bibliothèque pour interfaces utilisateur

### Gestion de Formulaires et Validation- **TypeScript** - Typage statique pour JavaScript

- **React Hook Form** - Gestion performante des formulaires- **Tailwind CSS** - Framework CSS utilitaire pour le design

- **Zod** - Validation de schémas TypeScript-first- **Framer Motion** - Bibliothèque d'animations fluides

- **@hookform/resolvers** - Intégration Zod avec React Hook Form- **Lucide React** - Bibliothèque d'icônes modernes



### Communication API### Gestion de Formulaires et Validation

- **Axios** - Client HTTP avec intercepteurs- **React Hook Form** - Gestion performante des formulaires

- **JS Cookie** - Gestion des cookies côté client- **Zod** - Validation de schémas TypeScript-first

- **@hookform/resolvers** - Intégration Zod avec React Hook Form

### Interface Utilisateur

- **@headlessui/react** - Composants UI accessibles### Communication API

- **@heroicons/react** - Icônes officielles Tailwind- **Axios** - Client HTTP avec intercepteurs

- **clsx** - Utilitaire pour classes conditionnelles- **JS Cookie** - Gestion des cookies côté client

- **React Hot Toast** - Notifications élégantes

### Interface Utilisateur

### Utilitaires- **@headlessui/react** - Composants UI accessibles

- **date-fns** - Manipulation et formatage de dates- **@heroicons/react** - Icônes officielles Tailwind

- **Autoprefixer** - Préfixes CSS automatiques- **clsx** - Utilitaire pour classes conditionnelles

- **PostCSS** - Transformation CSS- **React Hot Toast** - Notifications élégantes



### Outils de Développement### Utilitaires

- **ESLint** - Linter JavaScript/TypeScript- **date-fns** - Manipulation et formatage de dates

- **Prettier** - Formatage de code- **Autoprefixer** - Préfixes CSS automatiques

- **@typescript-eslint** - Règles ESLint pour TypeScript- **PostCSS** - Transformation CSS

- **@tailwindcss/forms** - Styles de formulaires

- **@tailwindcss/typography** - Styles typographiques### Outils de Développement

- **ESLint** - Linter JavaScript/TypeScript

### Serveur et Build- **Prettier** - Formatage de code

- **Node.js >= 18.0.0** - Runtime JavaScript- **@typescript-eslint** - Règles ESLint pour TypeScript

- **Turbopack** - Bundler ultra-rapide (dev mode)- **@tailwindcss/forms** - Styles de formulaires

- **Webpack** - Module bundler- **@tailwindcss/typography** - Styles typographiques



### Architecture### Serveur et Build

- **App Router** - Système de routage Next.js 14- **Node.js >= 18.0.0** - Runtime JavaScript

- **Server Components** - Composants React côté serveur- **Turbopack** - Bundler ultra-rapide (dev mode)

- **API Routes** - Endpoints API intégrés- **Webpack** - Module bundler

- **Middleware** - Logique de requête personnalisée

### Architecture

## Structure du Projet- **App Router** - Système de routage Next.js 14

- **Server Components** - Composants React côté serveur

```- **API Routes** - Endpoints API intégrés

abricot/- **Middleware** - Logique de requête personnalisée

├── public/                     # Fichiers statiques publics

│   ├── favicon.svg            # Icône du site## Structure du Projet

│   ├── icons/                 # Icônes SVG

│   │   ├── dashboard-icon.svg```

│   │   ├── projects-white.svgabricot/

│   │   ├── star_1.svg├── public/                     # Fichiers statiques publics

│   │   └── team-icon.svg│   ├── favicon.svg            # Icône du site

│   ├── images/                # Images│   ├── icons/                 # Icônes SVG

│   │   ├── backgrounds/       # Images de fond│   │   ├── dashboard-icon.svg

│   │   │   ├── login-bg.jpg│   │   ├── projects-white.svg

│   │   │   └── signin-bg.png│   │   ├── star_1.svg

│   │   ├── icons/             # Icônes additionnelles│   │   └── team-icon.svg

│   │   │   ├── calendar-icon.svg│   ├── images/                # Images

│   │   │   ├── comments-icon.svg│   │   ├── backgrounds/       # Images de fond

│   │   │   ├── delete-icon.svg│   │   │   ├── login-bg.jpg

│   │   │   ├── edit-icon.svg│   │   │   └── signin-bg.png

│   │   │   ├── folder-icon.svg│   │   ├── icons/             # Icônes additionnelles

│   │   │   ├── kanban-icon.svg│   │   │   ├── calendar-icon.svg

│   │   │   ├── list-icon.svg│   │   │   ├── comments-icon.svg

│   │   │   └── search-icon.svg│   │   │   ├── delete-icon.svg

│   │   ├── logo-black.svg│   │   │   ├── edit-icon.svg

│   │   └── logo.svg│   │   │   ├── folder-icon.svg

│   └── icons.json             # Configuration des icônes│   │   │   ├── kanban-icon.svg

││   │   │   ├── list-icon.svg

├── src/│   │   │   └── search-icon.svg

│   ├── app/                   # App Router de Next.js│   │   ├── logo-black.svg

│   │   ├── layout.tsx         # Layout racine│   │   └── logo.svg

│   │   ├── page.tsx           # Page d'accueil│   └── icons.json             # Configuration des icônes

│   │   ├── globals.css        # Styles globaux│

│   │   │├── src/

│   │   ├── api/               # Routes API│   ├── app/                   # App Router de Next.js

│   │   │   ├── auth/          # Authentification│   │   ├── layout.tsx         # Layout racine

│   │   │   │   ├── login/route.ts      # Connexion│   │   ├── page.tsx           # Page d'accueil

│   │   │   │   ├── register/route.ts   # Inscription│   │   ├── globals.css        # Styles globaux

│   │   │   │   ├── me/route.ts         # Profil utilisateur│   │   │

│   │   │   │   ├── profile/route.ts    # Mise à jour profil│   │   ├── api/               # Routes API

│   │   │   │   └── password/route.ts   # Changement mot de passe│   │   │   ├── auth/          # Authentification

│   │   │   ││   │   │   │   ├── login/route.ts      # Connexion

│   │   │   ├── projects/      # Gestion projets│   │   │   │   ├── register/route.ts   # Inscription

│   │   │   │   ├── route.ts   # CRUD projets│   │   │   │   ├── me/route.ts         # Profil utilisateur

│   │   │   │   └── [id]/      # Projet spécifique│   │   │   │   ├── profile/route.ts    # Mise à jour profil

│   │   │   │       ├── route.ts│   │   │   │   └── password/route.ts   # Changement mot de passe

│   │   │   │       ├── members/        # Membres du projet│   │   │   │

│   │   │   │       │   ├── route.ts│   │   │   ├── projects/      # Gestion projets

│   │   │   │       │   └── [userId]/route.ts│   │   │   │   ├── route.ts   # CRUD projets

│   │   │   │       ├── contributors/   # Contributeurs│   │   │   │   └── [id]/      # Projet spécifique

│   │   │   │       │   ├── route.ts│   │   │   │       ├── route.ts

│   │   │   │       │   └── [userId]/route.ts│   │   │   │       ├── members/        # Membres du projet

│   │   │   │       └── tasks/          # Tâches du projet│   │   │   │       │   ├── route.ts

│   │   │   │           └── route.ts│   │   │   │       │   └── [userId]/route.ts

│   │   │   ││   │   │   │       ├── contributors/   # Contributeurs

│   │   │   ├── tasks/         # Gestion tâches│   │   │   │       │   ├── route.ts

│   │   │   │   ├── route.ts   # CRUD tâches│   │   │   │       │   └── [userId]/route.ts

│   │   │   │   └── [id]/      # Tâche spécifique│   │   │   │       └── tasks/          # Tâches du projet

│   │   │   │       ├── route.ts│   │   │   │           └── route.ts

│   │   │   │       └── comments/       # Commentaires│   │   │   │

│   │   │   │           └── route.ts│   │   │   ├── tasks/         # Gestion tâches

│   │   │   ││   │   │   │   ├── route.ts   # CRUD tâches

│   │   │   ├── dashboard/     # Statistiques│   │   │   │   └── [id]/      # Tâche spécifique

│   │   │   │   └── tasks/route.ts│   │   │   │       ├── route.ts

│   │   │   ││   │   │   │       └── comments/       # Commentaires

│   │   │   ├── users/         # Utilisateurs│   │   │   │           └── route.ts

│   │   │   │   ├── route.ts│   │   │   │

│   │   │   │   └── [id]/route.ts│   │   │   ├── dashboard/     # Statistiques

│   │   │   ││   │   │   │   └── tasks/route.ts

│   │   │   └── ai/            # Intelligence Artificielle│   │   │   │

│   │   │       └── generate-task/route.ts│   │   │   ├── users/         # Utilisateurs

│   │   ││   │   │   │   ├── route.ts

│   │   ├── auth/              # Pages d'authentification│   │   │   │   └── [id]/route.ts

│   │   │   ├── login/page.tsx│   │   │   │

│   │   │   ├── register/page.tsx│   │   │   └── ai/            # Intelligence Artificielle

│   │   │   └── forgot-password/page.tsx│   │   │       └── generate-task/route.ts

│   │   ││   │   │

│   │   ├── dashboard/         # Tableau de bord│   │   ├── auth/              # Pages d'authentification

│   │   │   └── page.tsx│   │   │   ├── login/page.tsx

│   │   ││   │   │   ├── register/page.tsx

│   │   ├── projects/          # Pages projets│   │   │   └── forgot-password/page.tsx

│   │   │   ├── page.tsx       # Liste des projets│   │   │

│   │   │   └── [id]/page.tsx  # Détail projet│   │   ├── dashboard/         # Tableau de bord

│   │   ││   │   │   └── page.tsx

│   │   ├── tasks/             # Pages tâches│   │   │

│   │   │   └── page.tsx│   │   ├── projects/          # Pages projets

│   │   ││   │   │   ├── page.tsx       # Liste des projets

│   │   ├── calendar/          # Calendrier│   │   │   └── [id]/page.tsx  # Détail projet

│   │   │   └── page.tsx│   │   │

│   │   ││   │   ├── tasks/             # Pages tâches

│   │   ├── reports/           # Rapports│   │   │   └── page.tsx

│   │   │   └── page.tsx│   │   │

│   │   ││   │   ├── calendar/          # Calendrier

│   │   ├── team/              # Équipe│   │   │   └── page.tsx

│   │   │   └── page.tsx│   │   │

│   │   ││   │   ├── reports/           # Rapports

│   │   ├── account/           # Compte utilisateur│   │   │   └── page.tsx

│   │   │   └── page.tsx│   │   │

│   │   ││   │   ├── team/              # Équipe

│   │   ├── ai/                # IA│   │   │   └── page.tsx

│   │   │   └── page.tsx│   │   │

│   │   ││   │   ├── account/           # Compte utilisateur

│   │   └── showcase/          # Vitrine│   │   │   └── page.tsx

│   │       └── page.tsx│   │   │

│   ││   │   ├── ai/                # IA

│   ├── components/            # Composants React│   │   │   └── page.tsx

│   │   ├── layout/            # Composants de mise en page│   │   │

│   │   │   ├── Layout.tsx     # Layout principal│   │   └── showcase/          # Vitrine

│   │   │   ├── Header.tsx     # En-tête│   │       └── page.tsx

│   │   │   ├── Sidebar.tsx    # Barre latérale│   │

│   │   │   ├── Footer.tsx     # Pied de page│   ├── components/            # Composants React

│   │   │   └── index.ts       # Exports│   │   ├── layout/            # Composants de mise en page

│   │   ││   │   │   ├── Layout.tsx     # Layout principal

│   │   ├── auth/              # Composants d'authentification│   │   │   ├── Header.tsx     # En-tête

│   │   │   ├── ProtectedRoute.tsx  # Protection de routes│   │   │   ├── Sidebar.tsx    # Barre latérale

│   │   │   ├── RoleGuard.tsx       # Contrôle d'accès│   │   │   ├── Footer.tsx     # Pied de page

│   │   │   └── index.ts│   │   │   └── index.ts       # Exports

│   │   ││   │   │

│   │   ├── ui/                # Composants d'interface│   │   ├── auth/              # Composants d'authentification

│   │   │   ├── Button.tsx     # Bouton réutilisable│   │   │   ├── ProtectedRoute.tsx  # Protection de routes

│   │   │   ├── Input.tsx      # Champ de saisie│   │   │   ├── RoleGuard.tsx       # Contrôle d'accès

│   │   │   ├── Card.tsx       # Carte de contenu│   │   │   └── index.ts

│   │   │   ├── Modal.tsx      # Modal générique│   │   │

│   │   │   ├── TaskCard.tsx   # Carte de tâche│   │   ├── ui/                # Composants d'interface

│   │   │   ├── ProjectTaskCard.tsx  # Carte projet│   │   │   ├── Button.tsx     # Bouton réutilisable

│   │   │   ├── KanbanColumn.tsx     # Colonne Kanban│   │   │   ├── Input.tsx      # Champ de saisie

│   │   │   ├── Tag.tsx              # Tag/étiquette│   │   │   ├── Card.tsx       # Carte de contenu

│   │   │   ├── Logo.tsx             # Logo│   │   │   ├── Modal.tsx      # Modal générique

│   │   │   ├── CreateProjectModal.tsx│   │   │   ├── TaskCard.tsx   # Carte de tâche

│   │   │   ├── EditProjectModal.tsx│   │   │   ├── ProjectTaskCard.tsx  # Carte projet

│   │   │   ├── CreateTaskModal.tsx│   │   │   ├── KanbanColumn.tsx     # Colonne Kanban

│   │   │   ├── EditTaskModal.tsx│   │   │   ├── Tag.tsx              # Tag/étiquette

│   │   │   ├── AITaskModal.tsx│   │   │   ├── Logo.tsx             # Logo

│   │   │   ├── ConfirmModal.tsx│   │   │   ├── CreateProjectModal.tsx

│   │   │   └── index.ts│   │   │   ├── EditProjectModal.tsx

│   │   ││   │   │   ├── CreateTaskModal.tsx

│   │   ├── examples/          # Exemples de composants│   │   │   ├── EditTaskModal.tsx

│   │   │   └── ResponsiveExample.tsx│   │   │   ├── AITaskModal.tsx

│   │   ││   │   │   ├── ConfirmModal.tsx

│   │   ├── Header.tsx         # En-tête alternatif│   │   │   └── index.ts

│   │   ├── Footer.tsx         # Pied de page alternatif│   │   │

│   │   └── index.ts           # Exports généraux│   │   ├── examples/          # Exemples de composants

│   ││   │   │   └── ResponsiveExample.tsx

│   ├── contexts/              # Contextes React│   │   │

│   │   └── AuthContext.tsx    # Contexte d'authentification│   │   ├── Header.tsx         # En-tête alternatif

│   ││   │   ├── Footer.tsx         # Pied de page alternatif

│   ├── hooks/                 # Hooks personnalisés│   │   └── index.ts           # Exports généraux

│   │   ├── useAuth.ts         # Hook d'authentification│   │

│   │   └── useFormValidation.ts # Hook de validation│   ├── contexts/              # Contextes React

│   ││   │   └── AuthContext.tsx    # Contexte d'authentification

│   ├── services/              # Services d'API│   │

│   │   ├── auth.ts            # Services d'authentification│   ├── hooks/                 # Hooks personnalisés

│   │   ├── projects.ts        # Services de projets│   │   ├── useAuth.ts         # Hook d'authentification

│   │   ├── tasks.ts           # Services de tâches│   │   └── useFormValidation.ts # Hook de validation

│   │   ├── comments.ts        # Services de commentaires│   │

│   │   └── users.ts           # Services d'utilisateurs│   ├── services/              # Services d'API

│   ││   │   ├── auth.ts            # Services d'authentification

│   ├── lib/                   # Bibliothèques et configurations│   │   ├── projects.ts        # Services de projets

│   │   ├── api.ts             # Configuration Axios│   │   ├── tasks.ts           # Services de tâches

│   │   ├── theme.ts           # Configuration du thème│   │   ├── comments.ts        # Services de commentaires

│   │   └── design-tokens.ts   # Tokens de design│   │   └── users.ts           # Services d'utilisateurs

│   ││   │

│   ├── types/                 # Définitions TypeScript│   ├── lib/                   # Bibliothèques et configurations

│   │   ├── index.ts           # Types généraux│   │   ├── api.ts             # Configuration Axios

│   │   ├── auth.ts            # Types d'authentification│   │   ├── theme.ts           # Configuration du thème

│   │   ├── project.ts         # Types de projets│   │   └── design-tokens.ts   # Tokens de design

│   │   ├── task.ts            # Types de tâches│   │

│   │   └── backend.ts         # Types backend│   ├── types/                 # Définitions TypeScript

│   ││   │   ├── index.ts           # Types généraux

│   └── utils/                 # Fonctions utilitaires│   │   ├── auth.ts            # Types d'authentification

│       └── index.ts           # Utilitaires divers│   │   ├── project.ts         # Types de projets

││   │   ├── task.ts            # Types de tâches

├── middleware.ts              # Middleware Next.js│   │   └── backend.ts         # Types backend

├── next.config.js             # Configuration Next.js│   │

├── tailwind.config.js         # Configuration Tailwind│   └── utils/                 # Fonctions utilitaires

├── postcss.config.js          # Configuration PostCSS│       └── index.ts           # Utilitaires divers

├── tsconfig.json              # Configuration TypeScript│

├── next-env.d.ts              # Types Next.js├── middleware.ts              # Middleware Next.js

├── .eslintrc.json             # Configuration ESLint├── next.config.js             # Configuration Next.js

├── .prettierrc.json           # Configuration Prettier├── tailwind.config.js         # Configuration Tailwind

├── .gitignore                 # Fichiers ignorés par Git├── postcss.config.js          # Configuration PostCSS

├── .env.example               # Exemple de variables d'environnement├── tsconfig.json              # Configuration TypeScript

├── package.json               # Dépendances et scripts├── next-env.d.ts              # Types Next.js

├── package-lock.json          # Verrouillage des versions├── .eslintrc.json             # Configuration ESLint

├── yarn.lock                  # Verrouillage Yarn├── .prettierrc.json           # Configuration Prettier

└── README.md                  # Documentation├── .gitignore                 # Fichiers ignorés par Git

```├── .env.example               # Exemple de variables d'environnement

├── package.json               # Dépendances et scripts

## Installation├── package-lock.json          # Verrouillage des versions

├── yarn.lock                  # Verrouillage Yarn

### Prérequis└── README.md                  # Documentation

```

- **Node.js**: Version 18.0.0 ou supérieure

- **Gestionnaire de paquets**: npm, yarn ou pnpm## Architecture

- **Navigateur moderne**: Chrome, Firefox, Safari ou Edge

- **Éditeur de code**: Visual Studio Code recommandé### Architecture Next.js 14 App Router



### Étapes d'InstallationL'application utilise le nouveau système App Router de Next.js 14, qui offre :



1. **Cloner le projet****Server Components par défaut**

   ```powershell- Rendu côté serveur optimisé

   git clone https://github.com/AvelinoBorges/Abricot-Front.git- Réduction de la taille du bundle JavaScript

   cd Abricot-Front- Amélioration des performances

   ```- Meilleur SEO



2. **Installer les dépendances****Client Components**

   ```powershell- Marqués avec 'use client'

   npm install- Interactivité et hooks React

   ```- Gestion d'état côté client

- Événements utilisateur

3. **Configurer les variables d'environnement**

   **Route Handlers (API)**

   Créer un fichier `.env.local` à la racine du projet :- Endpoints API dans `/app/api`

   ```env- Support des méthodes HTTP (GET, POST, PUT, DELETE)

   # API Backend- Middleware personnalisé

   NEXT_PUBLIC_API_URL=http://localhost:3000- Gestion des erreurs centralisée

   

   # Configuration Next.js### Architecture des Composants

   NEXT_PUBLIC_APP_URL=http://localhost:3001

   **Pattern de Composition**

   # Clés API (si nécessaire)```

   NEXT_PUBLIC_AI_API_KEY=votre_cle_apiLayout (racine)

   ```  ├── Header

  │   ├── Logo

4. **Démarrer le serveur de développement**  │   ├── Navigation

   ```powershell  │   └── UserMenu

   npm run dev  ├── Sidebar

   ```  │   ├── NavItems

  │   └── UserProfile

5. **Accéder à l'application**  ├── Main Content (pages)

     │   ├── Page-specific components

   Ouvrir le navigateur et accéder à : [http://localhost:3001](http://localhost:3001)  │   └── UI components

  └── Footer

## Configuration```



### Variables d'Environnement**Hiérarchie des Composants**

```

Créer un fichier `.env.local` avec les variables suivantes :Components/

  ├── layout/          # Structure de page

```env  ├── auth/            # Authentification

# URL de l'API backend  ├── ui/              # Composants réutilisables

NEXT_PUBLIC_API_URL=http://localhost:3000  └── examples/        # Exemples et demos

```

# URL de l'application

NEXT_PUBLIC_APP_URL=http://localhost:3001### Gestion d'État



# Clé API pour l'IA (optionnel)**Context API**

NEXT_PUBLIC_AI_API_KEY=your_api_key_here- `AuthContext` : État d'authentification global

- Accessible dans toute l'application

# Configuration de production (optionnel)- Provider au niveau racine

NODE_ENV=development

```**React Hooks**

- `useState` : État local

### Scripts Disponibles- `useEffect` : Effets de bord

- `useContext` : Accès aux contextes

```powershell- `useAuth` : Hook personnalisé d'authentification

# Développement avec Turbopack (ultra-rapide)

npm run dev**Gestion de Formulaires**

- React Hook Form pour les performances

# Build de production- Validation avec Zod

npm run build- État géré localement



# Démarrer en production### Flux de Requête

npm run start

```

# Linting1. Utilisateur accède à /dashboard

npm run lint2. middleware.ts vérifie l'authentification

```3. Si authentifié → Continue

4. app/dashboard/page.tsx (Server Component)

## Utilisation5. Récupération des données côté serveur

6. Rendu HTML côté serveur

### Création de Compte7. Hydratation côté client

8. Composants interactifs (Client Components)

1. Accéder à la page d'inscription : `/auth/register`9. Réponse envoyée au navigateur

2. Remplir le formulaire avec email, nom et mot de passe```

3. Cliquer sur "S'inscrire"

4. Redirection automatique vers le tableau de bord### Communication API



### Connexion**Configuration Axios** (`lib/api.ts`)

```typescript

1. Accéder à : `/auth/login`import axios from 'axios';

2. Saisir email et mot de passe

3. Cliquer sur "Se connecter"const api = axios.create({

  baseURL: process.env.NEXT_PUBLIC_API_URL,

### Créer un Projet  headers: {

    'Content-Type': 'application/json',

1. Accéder au dashboard : `/dashboard`  },

2. Cliquer sur "Nouveau Projet"});

3. Remplir le formulaire (nom, description, contributeurs)

4. Cliquer sur "Créer le projet"// Intercepteur pour ajouter le token

api.interceptors.request.use((config) => {

### Gérer les Tâches  const token = getToken();

  if (token) {

**Créer une tâche :**    config.headers.Authorization = `Bearer ${token}`;

1. Dans un projet, cliquer sur "Nouvelle Tâche"  }

2. Remplir les informations (titre, description, priorité, assigné, date)  return config;

3. Cliquer sur "Créer"});

```

**Vue Kanban :**

- Accéder à `/tasks` pour voir les tâches organisées par statut**Services** (`services/`)

- Glisser-déposer les tâches entre les colonnes- Encapsulation de la logique API

- Méthodes typées avec TypeScript

## Sécurité- Gestion des erreurs

- Transformation des données

### Mesures de Sécurité Implémentées

### Système de Routing

- **Authentification**: Tokens JWT, cookies sécurisés (httpOnly, secure)

- **Protection des Routes**: Middleware Next.js, composants ProtectedRoute et RoleGuard**App Router automatique**

- **Protection XSS**: Échappement automatique par React, validation avec Zod```

- **Protection CSRF**: Tokens CSRF, vérification des originesapp/

- **Validation des Données**: Validation côté client et serveur avec TypeScript  ├── page.tsx                → /

  ├── dashboard/

## Architecture  │   └── page.tsx            → /dashboard

  ├── projects/

### Architecture Next.js 14 App Router  │   ├── page.tsx            → /projects

  │   └── [id]/

L'application utilise le nouveau système App Router de Next.js 14 avec :  │       └── page.tsx        → /projects/:id

  └── api/

- **Server Components par défaut** : Rendu côté serveur optimisé      └── projects/

- **Client Components** : Marqués avec 'use client' pour l'interactivité          └── route.ts        → /api/projects

- **Route Handlers (API)** : Endpoints API dans `/app/api````

- **Middleware** : Gestion de l'authentification et des redirections

**Routes Dynamiques**

### Flux de Requête- `[id]` : Paramètre dynamique

- `[...slug]` : Capture tout

```- Accès via `params` dans les composants

1. Utilisateur accède à /dashboard

2. middleware.ts vérifie l'authentification### Typage TypeScript

3. Si authentifié → Continue

4. app/dashboard/page.tsx (Server Component)**Définitions de Types** (`types/`)

5. Récupération des données côté serveur```typescript

6. Rendu HTML côté serveur// types/project.ts

7. Hydratation côté clientexport interface Project {

8. Composants interactifs (Client Components)  id: string;

```  name: string;

  description: string;

## Routes API  createdAt: Date;

  members: User[];

### Authentification}

| Méthode | URL | Description |

|---------|-----|-------------|// types/task.ts

| POST | `/api/auth/register` | Inscription utilisateur |export interface Task {

| POST | `/api/auth/login` | Connexion utilisateur |  id: string;

| GET | `/api/auth/me` | Informations utilisateur |  title: string;

| PUT | `/api/auth/profile` | Mise à jour profil |  status: 'todo' | 'in_progress' | 'done';

| POST | `/api/auth/password` | Changement mot de passe |  priority: 'low' | 'medium' | 'high';

}

### Projets```

| Méthode | URL | Description |

|---------|-----|-------------|**Avantages**

| GET | `/api/projects` | Liste des projets |- Auto-complétion

| POST | `/api/projects` | Créer un projet |- Détection d'erreurs à la compilation

| GET | `/api/projects/[id]` | Détails d'un projet |- Documentation automatique

| PUT | `/api/projects/[id]` | Modifier un projet |- Refactoring sûr

| DELETE | `/api/projects/[id]` | Supprimer un projet |

## Routes API

### Tâches

| Méthode | URL | Description |### Documentation des Endpoints

|---------|-----|-------------|

| GET | `/api/tasks` | Liste des tâches |### Authentification

| POST | `/api/tasks` | Créer une tâche |

| GET | `/api/tasks/[id]` | Détails d'une tâche || Méthode | URL | Description | Auth | Body |

| PUT | `/api/tasks/[id]` | Modifier une tâche ||---------|-----|-------------|------|------|

| DELETE | `/api/tasks/[id]` | Supprimer une tâche || POST | `/api/auth/register` | Inscription utilisateur | Non | `{ email, password, name }` |

| POST | `/api/auth/login` | Connexion utilisateur | Non | `{ email, password }` |

### Intelligence Artificielle| GET | `/api/auth/me` | Informations utilisateur | Oui | - |

| Méthode | URL | Description || PUT | `/api/auth/profile` | Mise à jour profil | Oui | `{ name, email, photo }` |

|---------|-----|-------------|| POST | `/api/auth/password` | Changement mot de passe | Oui | `{ oldPassword, newPassword }` |

| POST | `/api/ai/generate-task` | Générer tâche avec IA |

### Projets

## Développement

| Méthode | URL | Description | Auth | Body |

### Ajouter un Nouveau Composant|---------|-----|-------------|------|------|

| GET | `/api/projects` | Liste des projets | Oui | - |

1. Créer le fichier dans `src/components/ui/MonComposant.tsx`| POST | `/api/projects` | Créer un projet | Oui | `{ name, description, startDate, endDate }` |

2. Implémenter le composant avec TypeScript| GET | `/api/projects/[id]` | Détails d'un projet | Oui | - |

3. Exporter dans `index.ts`| PUT | `/api/projects/[id]` | Modifier un projet | Oui | `{ name, description, ... }` |

| DELETE | `/api/projects/[id]` | Supprimer un projet | Oui | - |

### Ajouter une Nouvelle Page

### Membres de Projet

1. Créer `src/app/ma-page/page.tsx`

2. Accessible automatiquement à `/ma-page`| Méthode | URL | Description | Auth | Body |

|---------|-----|-------------|------|------|

### Debugging| GET | `/api/projects/[id]/members` | Liste des membres | Oui | - |

| POST | `/api/projects/[id]/members` | Ajouter un membre | Oui | `{ userId, role }` |

- Erreurs affichées automatiquement en développement| PUT | `/api/projects/[id]/members/[userId]` | Modifier rôle | Oui | `{ role }` |

- React Developer Tools pour inspecter les composants| DELETE | `/api/projects/[id]/members/[userId]` | Retirer un membre | Oui | - |

- Console du navigateur pour les logs client

- Terminal pour les logs serveur### Contributeurs



## Roadmap| Méthode | URL | Description | Auth | Body |

|---------|-----|-------------|------|------|

### Version 1.0 - Actuelle ✅| GET | `/api/projects/[id]/contributors` | Liste contributeurs | Oui | - |

| POST | `/api/projects/[id]/contributors` | Ajouter contributeur | Oui | `{ userId }` |

- [x] Authentification et gestion des utilisateurs| DELETE | `/api/projects/[id]/contributors/[userId]` | Retirer contributeur | Oui | - |

- [x] Gestion des projets

- [x] Gestion des tâches### Tâches

- [x] Génération automatique de tâches par IA

- [x] Tableau de bord avec 3 vues| Méthode | URL | Description | Auth | Body |

- [x] Interface responsive|---------|-----|-------------|------|------|

| GET | `/api/tasks` | Liste des tâches | Oui | `?projectId=...&status=...` |

### Version 1.1 - À venir| POST | `/api/tasks` | Créer une tâche | Oui | `{ title, description, priority, ... }` |

| GET | `/api/tasks/[id]` | Détails d'une tâche | Oui | - |

- [ ] Recherche et filtrage avancés| PUT | `/api/tasks/[id]` | Modifier une tâche | Oui | `{ title, status, ... }` |

- [ ] Notifications en temps réel| DELETE | `/api/tasks/[id]` | Supprimer une tâche | Oui | - |

- [ ] Génération de rapports PDF

- [ ] Mode hors-ligne### Commentaires



## Auteur| Méthode | URL | Description | Auth | Body |

|---------|-----|-------------|------|------|

**Avelino Borges**| GET | `/api/tasks/[id]/comments` | Liste des commentaires | Oui | - |

| POST | `/api/tasks/[id]/comments` | Ajouter un commentaire | Oui | `{ content }` |

Développé pour le projet OpenClassrooms

### Tâches de Projet

## Licence

| Méthode | URL | Description | Auth | Body |

Ce projet est un projet éducatif. Tous droits réservés.|---------|-----|-------------|------|------|

| GET | `/api/projects/[id]/tasks` | Tâches d'un projet | Oui | `?status=...` |

## Remerciements

### Dashboard

- **Next.js Team** pour l'excellent framework

- **Vercel** pour l'hébergement et les outils| Méthode | URL | Description | Auth | Body |

- **Tailwind Labs** pour Tailwind CSS|---------|-----|-------------|------|------|

- **OpenClassrooms** pour la formation| GET | `/api/dashboard/tasks` | Statistiques dashboard | Oui | - |

- **La communauté open source** pour les outils et bibliothèques

### Utilisateurs

## Support

| Méthode | URL | Description | Auth | Body |

Pour obtenir de l'aide :|---------|-----|-------------|------|------|

- Ouvrir une issue dans le dépôt du projet| GET | `/api/users` | Liste des utilisateurs | Oui | `?search=...` |

- Consulter la documentation officielle de Next.js| GET | `/api/users/[id]` | Détails d'un utilisateur | Oui | - |



---### Intelligence Artificielle



**Version** : 0.1.0  | Méthode | URL | Description | Auth | Body |

**Dernière mise à jour** : 21 octobre 2025  |---------|-----|-------------|------|------|

**Statut** : En développement actif| POST | `/api/ai/generate-task` | Générer tâche avec IA | Oui | `{ context, description }` |


### Codes de Réponse HTTP

| Code | Signification | Description |
|------|---------------|-------------|
| 200 | OK | Requête réussie |
| 201 | Created | Ressource créée |
| 400 | Bad Request | Données invalides |
| 401 | Unauthorized | Non authentifié |
| 403 | Forbidden | Non autorisé |
| 404 | Not Found | Ressource introuvable |
| 500 | Server Error | Erreur serveur |

## Développement

### Environnement de Développement

**Configuration Recommandée**
- **IDE**: Visual Studio Code
- **Extensions VSCode**:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - ESLint
  - Prettier - Code formatter
  - TypeScript Vue Plugin (Volar)
- **Navigateur**: Chrome avec React Developer Tools
- **Terminal**: PowerShell ou Windows Terminal

### Scripts Disponibles

```powershell
# Développement avec Turbopack (ultra-rapide)
npm run dev

# Développement mode legacy
npm run dev:legacy

# Build de production
npm run build

# Démarrer en production
npm run start

# Linting
npm run lint

# Correction automatique du linting
npm run lint:fix

# Formatage du code
npm run format

# Vérification des types TypeScript
npm run type-check
```

### Ajouter un Nouveau Composant

1. **Créer le fichier** dans le bon répertoire :
   ```powershell
   # Composant UI
   New-Item src/components/ui/MonComposant.tsx
   ```

2. **Structure de base** :
   ```typescript
   'use client'; // Si nécessaire
   
   import React from 'react';
   
   interface MonComposantProps {
     title: string;
     onClick?: () => void;
   }
   
   export const MonComposant: React.FC<MonComposantProps> = ({ 
     title, 
     onClick 
   }) => {
     return (
       <div className="mon-composant">
         <h2>{title}</h2>
         <button onClick={onClick}>Cliquer</button>
       </div>
     );
   };
   ```

3. **Exporter** dans `index.ts` :
   ```typescript
   export { MonComposant } from './MonComposant';
   ```

### Ajouter une Nouvelle Page

1. **Créer le répertoire et le fichier** :
   ```powershell
   New-Item src/app/ma-page/page.tsx
   ```

2. **Structure de base** :
   ```typescript
   export default function MaPage() {
     return (
       <div className="container mx-auto p-4">
         <h1 className="text-3xl font-bold">Ma Page</h1>
         <p>Contenu de ma page</p>
       </div>
     );
   }
   ```

3. **Accessible automatiquement** à `/ma-page`

### Ajouter un Service API

1. **Créer le fichier** dans `services/` :
   ```typescript
   // services/monService.ts
   import { api } from '@/lib/api';
   import type { MonType } from '@/types';
   
   export const monService = {
     getAll: async (): Promise<MonType[]> => {
       const response = await api.get('/endpoint');
       return response.data;
     },
     
     create: async (data: Partial<MonType>): Promise<MonType> => {
       const response = await api.post('/endpoint', data);
       return response.data;
     },
   };
   ```

### Debugging

**Afficher les erreurs Next.js** :
- Erreurs affichées automatiquement en développement
- Overlay d'erreur dans le navigateur
- Console du navigateur pour les erreurs client

**React Developer Tools** :
- Inspecter la hiérarchie des composants
- Voir les props et l'état
- Profiler les performances

**Logs** :
```typescript
// Côté serveur (affiche dans le terminal)
console.log('Server log:', data);

// Côté client (affiche dans la console du navigateur)
console.log('Client log:', data);
```

**TypeScript** :
```powershell
# Vérifier les erreurs TypeScript
npm run type-check
```

### Tests

**Structure de Tests** (à implémenter)
```
__tests__/
  ├── components/
  │   └── Button.test.tsx
  ├── services/
  │   └── auth.test.ts
  └── utils/
      └── helpers.test.ts
```

**Technologies Recommandées** :
- Jest : Framework de test
- React Testing Library : Test de composants
- Cypress : Tests end-to-end

### Conventions de Code

**Nommage** :
- Composants : PascalCase (`MonComposant.tsx`)
- Fonctions : camelCase (`maFonction()`)
- Fichiers : kebab-case ou PascalCase
- Types/Interfaces : PascalCase (`MonInterface`)

**Organisation des Imports** :
```typescript
// 1. Imports externes
import React from 'react';
import { useRouter } from 'next/navigation';

// 2. Imports internes
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks';

// 3. Imports de types
import type { User } from '@/types';

// 4. Imports de styles
import styles from './styles.module.css';
```

**Formatage** :
- 2 espaces pour l'indentation
- Point-virgule à la fin des lignes
- Guillemets simples pour les strings
- Prettier pour le formatage automatique

## Roadmap

### Version 1.0 - Actuelle

**Statut**: En production

**Fonctionnalités Complétées** :

**1. Authentification et Gestion des Utilisateurs**
- [x] Inscription/Connexion avec email et mot de passe
- [x] Gestion de profil (modification nom, email, mot de passe)
- [x] Système de rôles utilisateur par projet :
  - [x] Administrateur de projet (édition, suppression, gestion complète des tâches)
  - [x] Contributeur (création et suppression de tâches uniquement)
  - [x] Contrôle d'accès aux projets

**2. Gestion des Projets**
- [x] Création de projet (nom, description, contributeurs)
- [x] Attribution automatique comme administrateur du projet créé
- [x] Visualisation des projets (propriétaire ou contributeur)
- [x] Modification/Suppression de projet (administrateurs uniquement)
- [x] Ajout/Retrait de contributeurs

**3. Gestion des Tâches**
- [x] Création de tâche (titre, description, date d'échéance, statut)
- [x] Assignation de tâche à un ou plusieurs utilisateurs
- [x] Statuts de tâche (À faire, En cours, Terminée)
- [x] Système de commentaires sur les tâches

**4. Génération Automatique de Tâches par IA**
- [x] Saisie de prompt textuel libre
- [x] Analyse IA pour générer des tâches pertinentes
- [x] Affichage et modification de la liste générée
- [x] Association automatique au projet en cours

**5. Tableau de Bord et Vues**
- [x] Tableau de bord personnel avec 3 vues :
  - [x] Vue liste des tâches assignées (triées par urgence)
  - [x] Vue Kanban des tâches du mois par statut
  - [x] Vue liste des projets avec tâches assignées (triées par urgence)
- [x] Vue liste détaillée de toutes les tâches d'un projet
- [ ] Recherche et filtrage avancés (optionnel - en développement)

**6. Fonctionnalités Supplémentaires Implémentées**
- [x] Interface responsive (desktop, tablette, mobile)
- [x] Notifications toast pour les actions utilisateur
- [x] Gestion sécurisée des sessions
- [x] Protection des routes et contrôle d'accès



## Contribution

Ce projet est actuellement un projet éducatif développé dans le cadre d'une formation OpenClassrooms.



## Auteur

**Avelino Borges**

**Développé pour le projet OpenClassrooms**

## Licence

Ce projet est un projet éducatif. Tous droits réservés.

## Remerciements

- **Next.js Team** pour l'excellent framework
- **Vercel** pour l'hébergement et les outils
- **Tailwind Labs** pour Tailwind CSS
- **OpenClassrooms** pour la formation
- **La communauté open source** pour les outils et bibliothèques

## Support

Pour obtenir de l'aide :
- Ouvrir une issue dans le dépôt du projet
- Contacter l'équipe de développement
- Consulter la documentation officielle de Next.js

---

**Version** : 0.1.0  
**Dernière mise à jour** : 21 octobre 2025  
**Statut** : En développement actif
│   ├── icons/                  # Icônes SVG
│   │   └── *.svg               # Fichiers d'icônes
│   ├── images/                 # Images
│   │   ├── backgrounds/        # Images de fond
│   │   └── icons/              # Icônes raster
│   └── icons.json              # Configuration des icônes
│
├── src/
│   ├── app/                    # App Router de Next.js
│   │   ├── layout.tsx          # Layout racine
│   │   ├── page.tsx            # Page d'accueil
│   │   ├── globals.css         # Styles globaux
│   │   │
│   │   ├── api/                # Routes API
│   │   │   ├── auth/           # Authentification
│   │   │   │   ├── login/      # Connexion
│   │   │   │   ├── register/   # Inscription
│   │   │   │   ├── me/         # Profil utilisateur
│   │   │   │   ├── profile/    # Mise à jour profil
│   │   │   │   └── password/   # Changement mot de passe
│   │   │   │
│   │   │   ├── projects/       # Gestion projets
│   │   │   │   ├── route.ts    # CRUD projets
│   │   │   │   └── [id]/       # Projet spécifique
│   │   │   │       ├── route.ts
│   │   │   │       ├── members/        # Membres du projet
│   │   │   │       ├── contributors/   # Contributeurs
│   │   │   │       └── tasks/          # Tâches du projet
│   │   │   │
│   │   │   ├── tasks/          # Gestion tâches
│   │   │   │   ├── route.ts    # CRUD tâches
│   │   │   │   └── [id]/       # Tâche spécifique
│   │   │   │       ├── route.ts
│   │   │   │       └── comments/       # Commentaires
│   │   │   │
│   │   │   ├── dashboard/      # Statistiques
│   │   │   │   └── tasks/
│   │   │   │
│   │   │   ├── users/          # Utilisateurs
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │
│   │   │   └── ai/             # Intelligence Artificielle
│   │   │       └── generate-task/
│   │   │
│   │   ├── auth/               # Pages d'authentification
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── forgot-password/
│   │   │       └── page.tsx
│   │   │
│   │   ├── dashboard/          # Tableau de bord
│   │   │   └── page.tsx
│   │   │
│   │   ├── projects/           # Pages projets
│   │   │   ├── page.tsx        # Liste des projets
│   │   │   └── [id]/
│   │   │       └── page.tsx    # Détail projet
│   │   │
│   │   ├── tasks/              # Pages tâches
│   │   │   └── page.tsx
│   │   │
│   │   ├── calendar/           # Calendrier
│   │   │   └── page.tsx
│   │   │
│   │   ├── reports/            # Rapports
│   │   │   └── page.tsx
│   │   │
│   │   ├── team/               # Équipe
│   │   │   └── page.tsx
│   │   │
│   │   ├── account/            # Compte utilisateur
│   │   │   └── page.tsx
│   │   │
│   │   ├── ai/                 # IA
│   │   │   └── page.tsx
│   │   │
│   │   └── showcase/           # Vitrine
│   │       └── page.tsx
│   │
│   ├── components/             # Composants React
│   │   ├── layout/             # Composants de mise en page
│   │   │   ├── Layout.tsx      # Layout principal
│   │   │   ├── Header.tsx      # En-tête
│   │   │   ├── Sidebar.tsx     # Barre latérale
│   │   │   ├── Footer.tsx      # Pied de page
│   │   │   └── index.ts        # Exports
│   │   │
│   │   ├── auth/               # Composants d'authentification
│   │   │   ├── ProtectedRoute.tsx  # Protection de routes
│   │   │   ├── RoleGuard.tsx       # Contrôle d'accès
│   │   │   └── index.ts
│   │   │
│   │   ├── ui/                 # Composants d'interface
│   │   │   ├── Button.tsx      # Bouton réutilisable
│   │   │   ├── Input.tsx       # Champ de saisie
│   │   │   ├── Card.tsx        # Carte de contenu
│   │   │   ├── Modal.tsx       # Modal générique
│   │   │   ├── TaskCard.tsx    # Carte de tâche
│   │   │   ├── ProjectTaskCard.tsx  # Carte projet
│   │   │   ├── KanbanColumn.tsx     # Colonne Kanban
│   │   │   ├── Tag.tsx              # Tag/étiquette
│   │   │   ├── Logo.tsx             # Logo
│   │   │   ├── CreateProjectModal.tsx
│   │   │   ├── EditProjectModal.tsx
│   │   │   ├── CreateTaskModal.tsx
│   │   │   ├── EditTaskModal.tsx
│   │   │   ├── AITaskModal.tsx
│   │   │   ├── ConfirmModal.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── examples/           # Exemples de composants
│   │   │   └── ResponsiveExample.tsx
│   │   │
│   │   ├── Header.tsx          # En-tête alternatif
│   │   ├── Footer.tsx          # Pied de page alternatif
│   │   └── index.ts            # Exports généraux
│   │
│   ├── contexts/               # Contextes React
│   │   └── AuthContext.tsx     # Contexte d'authentification
│   │
│   ├── hooks/                  # Hooks personnalisés
│   │   ├── useAuth.ts          # Hook d'authentification
│   │   └── useFormValidation.ts # Hook de validation
│   │
│   ├── services/               # Services d'API
│   │   ├── auth.ts             # Services d'authentification
│   │   ├── projects.ts         # Services de projets
│   │   ├── tasks.ts            # Services de tâches
│   │   ├── comments.ts         # Services de commentaires
│   │   └── users.ts            # Services d'utilisateurs
│   │
│   ├── lib/                    # Bibliothèques et configurations
│   │   ├── api.ts              # Configuration Axios
│   │   ├── theme.ts            # Configuration du thème
│   │   └── design-tokens.ts    # Tokens de design
│   │
│   ├── types/                  # Définitions TypeScript
│   │   ├── index.ts            # Types généraux
│   │   ├── auth.ts             # Types d'authentification
│   │   ├── project.ts          # Types de projets
│   │   ├── task.ts             # Types de tâches
│   │   └── backend.ts          # Types backend
│   │
│   └── utils/                  # Fonctions utilitaires
│       └── index.ts            # Utilitaires divers
│
├── middleware.ts               # Middleware Next.js
├── next.config.js              # Configuration Next.js
├── tailwind.config.js          # Configuration Tailwind
├── postcss.config.js           # Configuration PostCSS
├── tsconfig.json               # Configuration TypeScript
├── next-env.d.ts               # Types Next.js
├── package.json                # Dépendances et scripts
└── README.md                   # Documentation

```

## Installation

### Prérequis

- **Node.js**: Version 18.0.0 ou supérieure
- **Gestionnaire de paquets**: npm, yarn ou pnpm
- **Navigateur moderne**: Chrome, Firefox, Safari ou Edge
- **Éditeur de code**: Visual Studio Code recommandé

### Étapes d'Installation

1. **Cloner ou télécharger le projet**
   ```powershell
   git clone https://github.com/votre-utilisateur/abricot.git
   cd abricot
   ```

2. **Installer les dépendances**
   ```powershell
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Configurer les variables d'environnement**
   
   Créer un fichier `.env.local` à la racine du projet :
   ```env
   # API Backend
   NEXT_PUBLIC_API_URL=http://localhost:3000
   
   # Configuration Next.js
   NEXT_PUBLIC_APP_URL=http://localhost:3001
   
   # Clés API (si nécessaire)
   NEXT_PUBLIC_AI_API_KEY=votre_cle_api
   ```

4. **Démarrer le serveur de développement**
   ```powershell
   npm run dev
   # ou avec Turbopack (recommandé)
   npm run dev
   ```

5. **Accéder à l'application**
   
   Ouvrir le navigateur et accéder à : [http://localhost:3001](http://localhost:3001)

### Vérification de l'Installation

Une fois l'application démarrée, vous devriez voir :
- La page d'accueil du projet
- Un message de bienvenue
- Les options de connexion/inscription

## Configuration

### Variables d'Environnement

Créer un fichier `.env.local` avec les variables suivantes :

```env
# URL de l'API backend
NEXT_PUBLIC_API_URL=http://localhost:3000

# URL de l'application
NEXT_PUBLIC_APP_URL=http://localhost:3001

# Clé API pour l'IA (optionnel)
NEXT_PUBLIC_AI_API_KEY=your_api_key_here

# Configuration de production (optionnel)
NODE_ENV=development
```

### Configuration Next.js

Le fichier `next.config.js` contient la configuration principale :

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: false,
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    return config;
  },
}

module.exports = nextConfig
```

### Configuration Tailwind CSS

Le fichier `tailwind.config.js` définit le thème et les extensions :

```javascript
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Personnalisations du thème
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

### Scripts de Développement

Fichier `package.json` contient les scripts suivants :

```json
{
  "scripts": {
    "dev": "next dev --turbo -p 3001",
    "dev:legacy": "next dev -p 3001",
    "build": "next build",
    "start": "next start -p 3001",
    "lint": "next lint",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit"
  }
}
```

## Utilisation

### Création de Compte

1. Accéder à la page d'inscription : `http://localhost:3001/auth/register`
2. Remplir le formulaire avec :
   - Email (unique)
   - Nom complet
   - Mot de passe (minimum 8 caractères)
   - Confirmation du mot de passe
3. Cliquer sur "S'inscrire"
4. Redirection automatique vers le tableau de bord

### Connexion

1. Accéder à : `http://localhost:3001/auth/login`
2. Saisir email et mot de passe
3. Cliquer sur "Se connecter"
4. Accès au tableau de bord personnalisé

### Gérer son Compte

1. Cliquer sur l'icône de profil ou "Mon Compte"
2. URL : `http://localhost:3001/account`
3. Fonctionnalités disponibles :
   - Modifier les informations personnelles
   - Changer la photo de profil
   - Mettre à jour le mot de passe
   - Consulter les statistiques

### Créer un Projet

1. Accéder au dashboard : `http://localhost:3001/dashboard`
2. Cliquer sur "Nouveau Projet" ou le bouton "+"
3. Remplir le formulaire :
   - Nom du projet (obligatoire)
   - Description
   - Date de début et de fin
   - Membres de l'équipe
4. Cliquer sur "Créer le projet"
5. Le projet apparaît dans la liste

### Gérer les Tâches

**Créer une tâche :**
1. Dans un projet, cliquer sur "Nouvelle Tâche"
2. Remplir les informations :
   - Titre (obligatoire)
   - Description
   - Priorité (basse, moyenne, haute)
   - Assigné à
   - Date d'échéance
   - Tags
3. Cliquer sur "Créer"

**Vue Kanban :**
1. Accéder à : `http://localhost:3001/tasks`
2. Les tâches sont organisées en colonnes :
   - À faire
   - En cours
   - Terminé
3. Glisser-déposer les tâches entre les colonnes

**Commentaires :**
1. Ouvrir une tâche
2. Ajouter un commentaire dans le champ prévu
3. Cliquer sur "Envoyer"
4. Les commentaires apparaissent chronologiquement

### Utiliser l'IA

1. Cliquer sur "Générer avec IA" lors de la création d'une tâche
2. Décrire le contexte ou l'objectif
3. L'IA suggère :
   - Titre de la tâche
   - Description détaillée
   - Sous-tâches recommandées
4. Modifier si nécessaire et valider

### Consulter le Calendrier

1. Accéder à : `http://localhost:3001/calendar`
2. Vue mensuelle des tâches et événements
3. Cliquer sur une date pour voir les détails
4. Ajouter des événements directement

### Générer des Rapports

1. Accéder à : `http://localhost:3001/reports`
2. Sélectionner :
   - Type de rapport (projet, équipe, individuel)
   - Période
   - Métriques à inclure
3. Cliquer sur "Générer"
4. Visualiser ou exporter (PDF, CSV)

### Gérer l'Équipe

1. Accéder à : `http://localhost:3001/team`
2. Voir la liste des membres
3. Inviter de nouveaux membres :
   - Cliquer sur "Inviter"
   - Saisir l'email
   - Définir le rôle
4. Gérer les permissions

## Sécurité

### Mesures de Sécurité Implémentées

**Authentification**
- Tokens JWT pour l'authentification
- Cookies sécurisés (httpOnly, secure)
- Sessions avec expiration automatique
- Hachage des mots de passe côté backend

**Protection des Routes**
- Middleware Next.js pour vérifier l'authentification
- Composant `ProtectedRoute` pour les pages privées
- `RoleGuard` pour le contrôle d'accès basé sur les rôles
- Redirection automatique si non authentifié

**Protection XSS**
- Échappement automatique par React
- Validation des entrées utilisateur
- Sanitisation des données avec Zod
- Content Security Policy (CSP)

**Protection CSRF**
- Tokens CSRF dans les formulaires
- Vérification des origines
- SameSite cookies

**Validation des Données**
- Validation côté client avec Zod
- Validation côté serveur (API)
- Typage strict avec TypeScript
- Vérification des formats

**Sécurité des Fichiers**
- Validation du type MIME
- Limitation de la taille des fichiers
- Noms de fichiers sécurisés
- Stockage sécurisé

**Headers de Sécurité**
```javascript
// next.config.js
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        }
      ]
    }
  ]
}
```

### Bonnes Pratiques

**Gestion des Erreurs :**
```typescript
try {
  const response = await api.get('/endpoint');
  // Traiter la réponse
} catch (error) {
  if (axios.isAxiosError(error)) {
    // Gérer l'erreur API
    toast.error(error.response?.data?.message);
  }
}
```

**Validation avec Zod :**
```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const result = schema.safeParse(data);
if (!result.success) {
  // Gérer les erreurs de validation
}
```

## Architecture

```
abricot/
├── public/               # Fichiers statiques
│   ├── icons/           # Icônes SVG
│   └── images/          # Images
├── src/
│   ├── app/             # App Router de Next.js
│   │   ├── api/         # Routes de l'API
│   │   ├── auth/        # Pages d'authentification
│   │   ├── dashboard/   # Tableau de bord principal
│   │   ├── projects/    # Gestion de projets
│   │   ├── tasks/       # Gestion de tâches
│   │   ├── calendar/    # Calendrier
│   │   ├── reports/     # Rapports
│   │   └── team/        # Gestion d'équipe
│   ├── components/      # Composants React
│   │   ├── auth/        # Composants d'authentification
│   │   ├── layout/      # Composants de mise en page
│   │   └── ui/          # Composants d'interface utilisateur
│   ├── contexts/        # Contextes React
│   ├── hooks/           # Hooks personnalisés
│   ├── lib/             # Bibliothèques et configurations
│   ├── services/        # Services d'API
│   ├── types/           # Définitions de types TypeScript
│   └── utils/           # Fonctions utilitaires
├── middleware.ts        # Middleware de Next.js
├── next.config.js       # Configuration de Next.js
├── tailwind.config.js   # Configuration de Tailwind
└── tsconfig.json        # Configuration de TypeScript
```

## Routes de l'API

### Authentification
- `POST /api/auth/login` - Connexion utilisateur
- `POST /api/auth/register` - Inscription d'un nouvel utilisateur
- `GET /api/auth/me` - Informations de l'utilisateur authentifié
- `PUT /api/auth/profile` - Mettre à jour le profil
- `POST /api/auth/password` - Changer le mot de passe

### Projets
- `GET /api/projects` - Lister les projets
- `POST /api/projects` - Créer un projet
- `GET /api/projects/[id]` - Obtenir un projet spécifique
- `PUT /api/projects/[id]` - Mettre à jour un projet
- `DELETE /api/projects/[id]` - Supprimer un projet
- `GET /api/projects/[id]/members` - Lister les membres
- `POST /api/projects/[id]/members` - Ajouter un membre
- `GET /api/projects/[id]/tasks` - Lister les tâches du projet

### Tâches
- `GET /api/tasks` - Lister toutes les tâches
- `POST /api/tasks` - Créer une tâche
- `GET /api/tasks/[id]` - Obtenir une tâche spécifique
- `PUT /api/tasks/[id]` - Mettre à jour une tâche
- `DELETE /api/tasks/[id]` - Supprimer une tâche
- `GET /api/tasks/[id]/comments` - Lister les commentaires
- `POST /api/tasks/[id]/comments` - Ajouter un commentaire

### IA
- `POST /api/ai/generate-task` - Générer une tâche avec l'IA

### Tableau de Bord
- `GET /api/dashboard/tasks` - Obtenir les statistiques du tableau de bord

### Utilisateurs
- `GET /api/users` - Lister les utilisateurs
- `GET /api/users/[id]` - Obtenir un utilisateur spécifique

## Composants Principaux

### Layout
- `Layout` - Mise en page principale de l'application
- `Header` - En-tête avec navigation
- `Sidebar` - Barre latérale de navigation
- `Footer` - Pied de page

### UI
- `Button` - Bouton réutilisable
- `Input` - Champ de saisie
- `Card` - Carte de contenu
- `Modal` - Modal générique
- `TaskCard` - Carte de tâche
- `KanbanColumn` - Colonne du tableau Kanban
- `Tag` - Tag/étiquette
- `Logo` - Logo de l'application

### Modals
- `CreateProjectModal` - Modal de création de projet
- `EditProjectModal` - Modal d'édition de projet
- `CreateTaskModal` - Modal de création de tâche
- `EditTaskModal` - Modal d'édition de tâche
- `AITaskModal` - Modal de génération de tâche avec IA
- `ConfirmModal` - Modal de confirmation

### Authentification
- `ProtectedRoute` - Protection de routes
- `RoleGuard` - Contrôle d'accès par rôle

## Hooks Personnalisés

- `useAuth` - Hook d'authentification
- `useFormValidation` - Hook de validation de formulaires

## Services

Les services encapsulent la logique de communication avec l'API :

- `auth.ts` - Services d'authentification
- `projects.ts` - Services de projets
- `tasks.ts` - Services de tâches
- `comments.ts` - Services de commentaires
- `users.ts` - Services d'utilisateurs

## Contextes

- `AuthContext` - Contexte d'authentification global

## Stylisation

Le projet utilise Tailwind CSS avec une configuration personnalisée :

- Design tokens personnalisés
- Thème adaptable
- Composants stylisés avec classes utilitaires
- Plugins : @tailwindcss/forms, @tailwindcss/typography

## Bonnes Pratiques

- Composants fonctionnels avec TypeScript
- Hooks React pour la gestion d'état
- Séparation des responsabilités
- Code modulaire et réutilisable
- Validation de formulaires avec Zod
- Gestion des erreurs
- Retour visuel à l'utilisateur
- Responsive mobile-first

## Configuration TypeScript

Le projet utilise une configuration stricte de TypeScript avec :
- Vérification de types rigoureuse
- Alias de chemins configurés (@/)
- Support JSX
- Configuration optimisée pour Next.js

## Build et Déploiement

### Build de Production

```bash
npm run build
```

### Démarrer en Production

```bash
npm run start
```

### Déploiement

Le projet peut être facilement déployé sur des plateformes comme :
- Vercel (recommandé pour Next.js)
- Netlify
- Railway
- AWS
- Google Cloud Platform

## Contribuer

Les contributions sont les bienvenues ! Veuillez :

1. Faire un fork du projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/MaFonctionnalite`)
3. Committer vos changements (`git commit -m 'Ajoute MaFonctionnalite'`)
4. Pousser vers la branche (`git push origin feature/MaFonctionnalite`)
5. Ouvrir une Pull Request

## Conventions de Code

- Utiliser TypeScript pour tous les nouveaux fichiers
- Suivre les règles ESLint configurées
- Formater le code avec Prettier avant de committer
- Écrire des noms de variables et fonctions descriptifs
- Ajouter des commentaires si nécessaire
- Maintenir les composants petits et ciblés

## Support

Pour obtenir de l'aide, ouvrez une issue dans le dépôt du projet ou contactez l'équipe de développement.

## Licence

Ce projet est privé et propriétaire.

## Auteurs

Développé pour le projet Openclassrooms.

## Remerciements

- L'équipe Next.js pour l'excellent framework
- Vercel pour l'hébergement et les outils
- Tailwind Labs pour Tailwind CSS
- La communauté open source

---

Version : 0.1.0
