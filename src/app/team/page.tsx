/**
 * Page de gestion d'équipe
 */

import { Layout, PageContainer, Section } from '@/components/layout';
import { Button, Card, CardContent, Input, Select, Tag } from '@/components/ui';

export default function TeamPage() {
  return (
    <Layout
      pageTitle="Équipe"
      pageSubtitle="Gérez les membres et les rôles de votre équipe"
      headerActions={
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">
            Exporter liste
          </Button>
          <Button variant="primary" size="sm">
            Inviter membre
          </Button>
        </div>
      }
    >
      <PageContainer>
        {/* Vue d'ensemble de l'équipe */}
        <Section spacing="lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Total membres</p>
                    <p className="text-2xl font-bold text-neutral-950 mt-1">12</p>
                  </div>
                  <Tag variant="neutral" size="sm">Actifs</Tag>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Développeurs</p>
                    <p className="text-2xl font-bold text-brand-main-orange mt-1">7</p>
                  </div>
                  <Tag variant="warning" size="sm">Dev</Tag>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Designers</p>
                    <p className="text-2xl font-bold text-system-info-blue mt-1">3</p>
                  </div>
                  <Tag variant="info" size="sm">Design</Tag>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="md">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Managers</p>
                    <p className="text-2xl font-bold text-system-success-green mt-1">2</p>
                  </div>
                  <Tag variant="success" size="sm">Mgmt</Tag>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Filtres et recherche */}
        <Section spacing="md">
          <Card variant="outlined" padding="md">
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Rechercher un membre de l'équipe..."
                    leftIcon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    }
                  />
                </div>
                
                <div className="flex gap-3">
                  <Select
                    placeholder="Rôle"
                    options={[
                      { value: 'all', label: 'Tous les rôles' },
                      { value: 'admin', label: 'Administrateur' },
                      { value: 'manager', label: 'Manager' },
                      { value: 'developer', label: 'Développeur' },
                      { value: 'designer', label: 'Designer' },
                    ]}
                  />
                  
                  <Select
                    placeholder="Statut"
                    options={[
                      { value: 'all', label: 'Tous les statuts' },
                      { value: 'active', label: 'Actifs' },
                      { value: 'invited', label: 'Invités' },
                      { value: 'inactive', label: 'Inactifs' },
                    ]}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Liste des membres */}
        <Section 
          title="Membres de l'équipe" 
          subtitle="12 membres actifs"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Membre 1 */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-main-orange rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">MR</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-h6 font-semibold text-neutral-950 truncate">Marie Rodriguez</h3>
                      <Tag variant="success" size="sm">Actif</Tag>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">Lead Designer</p>
                    <p className="text-xs text-neutral-500 mb-3">marie.rodriguez@exemple.com</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <p className="text-neutral-600">Tâches actives: <span className="font-medium text-neutral-950">5</span></p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Membre 2 */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-system-success-green rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">AD</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-h6 font-semibold text-neutral-950 truncate">Alex Dubois</h3>
                      <Tag variant="success" size="sm">Actif</Tag>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">Développeur Full-Stack</p>
                    <p className="text-xs text-neutral-500 mb-3">alex.dubois@exemple.com</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <p className="text-neutral-600">Tâches actives: <span className="font-medium text-neutral-950">8</span></p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Membre 3 */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-secondary-orange rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">SL</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-h6 font-semibold text-neutral-950 truncate">Sophie Leroy</h3>
                      <Tag variant="success" size="sm">Actif</Tag>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">QA Engineer</p>
                    <p className="text-xs text-neutral-500 mb-3">sophie.leroy@exemple.com</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <p className="text-neutral-600">Tâches actives: <span className="font-medium text-neutral-950">4</span></p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Membre 4 */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-system-info-blue rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">MT</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-h6 font-semibold text-neutral-950 truncate">Marc Tremblay</h3>
                      <Tag variant="success" size="sm">Actif</Tag>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">DevOps Engineer</p>
                    <p className="text-xs text-neutral-500 mb-3">marc.tremblay@exemple.com</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <p className="text-neutral-600">Tâches actives: <span className="font-medium text-neutral-950">6</span></p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Membre invité */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-neutral-400 rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">JM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-h6 font-semibold text-neutral-950 truncate">Julie Martin</h3>
                      <Tag variant="warning" size="sm">Invité</Tag>
                    </div>
                    <p className="text-sm text-neutral-600 mb-2">Product Manager</p>
                    <p className="text-xs text-neutral-500 mb-3">julie.martin@exemple.com</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <p className="text-neutral-600">Invitation envoyée le 3 Nov</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="secondary" size="sm">
                          Renvoyer
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Placeholder pour plus de membres */}
            <Card variant="outlined" padding="lg" className="border-dashed">
              <CardContent>
                <div className="flex flex-col items-center justify-center text-center py-4">
                  <div className="w-12 h-12 bg-neutral-200 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-6 h-6 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h3 className="text-h6 font-semibold text-neutral-700 mb-2">Inviter un membre</h3>
                  <p className="text-sm text-neutral-500 mb-4">Ajoutez de nouveaux collaborateurs à votre équipe</p>
                  <Button variant="primary" size="sm">
                    Envoyer invitation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Statistiques d'équipe */}
        <Section 
          title="Performance de l'équipe" 
          subtitle="Aperçu de la productivité et de l'engagement"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="outlined" padding="lg">
              <CardContent>
                <h3 className="text-h6 font-semibold text-neutral-950 mb-4">Charge de travail</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Alex Dubois</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-neutral-200 rounded-full h-2">
                        <div className="bg-system-error-red h-2 rounded-full" style={{ width: '90%' }}></div>
                      </div>
                      <span className="text-xs text-neutral-600">90%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Marie Rodriguez</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-neutral-200 rounded-full h-2">
                        <div className="bg-system-warning-orange h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className="text-xs text-neutral-600">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Marc Tremblay</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-neutral-200 rounded-full h-2">
                        <div className="bg-system-success-green h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                      <span className="text-xs text-neutral-600">60%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardContent>
                <h3 className="text-h6 font-semibold text-neutral-950 mb-4">Tâches cette semaine</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Terminées</span>
                    <span className="text-lg font-semibold text-system-success-green">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">En cours</span>
                    <span className="text-lg font-semibold text-brand-main-orange">18</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">En retard</span>
                    <span className="text-lg font-semibold text-system-error-red">3</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardContent>
                <h3 className="text-h6 font-semibold text-neutral-950 mb-4">Projets actifs</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Refonte site web</span>
                    <Tag variant="success" size="sm">68%</Tag>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">App mobile</span>
                    <Tag variant="warning" size="sm">45%</Tag>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">Migration backend</span>
                    <Tag variant="info" size="sm">30%</Tag>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Insights IA */}
        <Section>
          <Card variant="default" className="bg-gradient-to-r from-brand-light-orange to-brand-main-orange border-0">
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-neutral-950">
                  <h3 className="text-h5 font-semibold mb-2">👥 Insights équipe IA</h3>
                  <p className="text-body-s mb-4">
                    Alex Dubois semble surchargé (90% de capacité). Nous suggérons de redistribuer 
                    2-3 tâches vers Marc Tremblay qui a plus de disponibilité.
                  </p>
                  <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm">
                      Rééquilibrer charges
                    </Button>
                    <Button variant="ghost" size="sm" className="text-neutral-800 hover:bg-white hover:bg-opacity-20">
                      Voir détails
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
