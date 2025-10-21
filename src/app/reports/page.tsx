/**
 * Page de rapports et analytics
 */

import { Layout, PageContainer, Section } from '@/components/layout';
import { Button, Card, CardContent, Select, Tag } from '@/components/ui';

export default function ReportsPage() {
  return (
    <Layout
      pageTitle="Rapports"
      pageSubtitle="Analytics et insights sur vos projets et équipe"
      headerActions={
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm">
            Exporter PDF
          </Button>
          <Button variant="secondary" size="sm">
            Programmer rapport
          </Button>
          <Button variant="primary" size="sm">
            Nouveau rapport
          </Button>
        </div>
      }
    >
      <PageContainer>
        {/* Filtres de période */}
        <Section spacing="md">
          <Card variant="outlined" padding="md">
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="flex gap-3">
                  <Select
                    placeholder="Période"
                    options={[
                      { value: 'week', label: 'Cette semaine' },
                      { value: 'month', label: 'Ce mois' },
                      { value: 'quarter', label: 'Ce trimestre' },
                      { value: 'year', label: 'Cette année' },
                      { value: 'custom', label: 'Période personnalisée' },
                    ]}
                  />
                  
                  <Select
                    placeholder="Projets"
                    options={[
                      { value: 'all', label: 'Tous les projets' },
                      { value: 'website', label: 'Refonte site web' },
                      { value: 'mobile', label: 'Application mobile' },
                      { value: 'backend', label: 'Migration backend' },
                    ]}
                  />

                  <Select
                    placeholder="Équipe"
                    options={[
                      { value: 'all', label: 'Toute l\'équipe' },
                      { value: 'dev', label: 'Développeurs' },
                      { value: 'design', label: 'Designers' },
                      { value: 'qa', label: 'QA' },
                    ]}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* KPI principales */}
        <Section 
          title="Métriques clés" 
          subtitle="Vue d'ensemble des performances"
          spacing="lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Productivité</p>
                    <p className="text-3xl font-bold text-system-success-green mt-1">94%</p>
                  </div>
                  <div className="w-10 h-10 bg-system-success-green bg-opacity-10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-system-success-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-system-success-green">+12%</span>
                  <span className="text-xs text-neutral-500">vs mois dernier</span>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Tâches terminées</p>
                    <p className="text-3xl font-bold text-brand-main-orange mt-1">234</p>
                  </div>
                  <div className="w-10 h-10 bg-brand-light-orange rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-brand-dark-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-system-success-green">+18</span>
                  <span className="text-xs text-neutral-500">cette semaine</span>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Temps moyen</p>
                    <p className="text-3xl font-bold text-system-info-blue mt-1">2.4j</p>
                  </div>
                  <div className="w-10 h-10 bg-system-info-blue bg-opacity-10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-system-info-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-system-success-green">-0.3j</span>
                  <span className="text-xs text-neutral-500">par tâche</span>
                </div>
              </CardContent>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-neutral-600 uppercase tracking-wider">Satisfaction</p>
                    <p className="text-3xl font-bold text-system-warning-orange mt-1">4.7</p>
                  </div>
                  <div className="w-10 h-10 bg-system-warning-orange bg-opacity-10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-system-warning-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-system-success-green">+0.2</span>
                  <span className="text-xs text-neutral-500">équipe</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Graphiques */}
        <Section spacing="lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progression des projets */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-h5 font-semibold text-neutral-950">Progression des projets</h3>
                  <Tag variant="info" size="sm">Ce mois</Tag>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-950">Refonte site web</span>
                      <span className="text-sm text-neutral-600">68%</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-3">
                      <div className="bg-system-success-green h-3 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-950">Application mobile</span>
                      <span className="text-sm text-neutral-600">45%</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-3">
                      <div className="bg-brand-main-orange h-3 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-950">Migration backend</span>
                      <span className="text-sm text-neutral-600">30%</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-3">
                      <div className="bg-system-warning-orange h-3 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-950">Système notifications</span>
                      <span className="text-sm text-neutral-600">85%</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-3">
                      <div className="bg-system-success-green h-3 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Répartition par statut */}
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-h5 font-semibold text-neutral-950">Répartition des tâches</h3>
                  <Tag variant="info" size="sm">Temps réel</Tag>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-system-success-green rounded-full"></div>
                      <span className="text-sm text-neutral-950">Terminées</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-neutral-950">74</p>
                      <p className="text-xs text-neutral-600">47%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-brand-main-orange rounded-full"></div>
                      <span className="text-sm text-neutral-950">En cours</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-neutral-950">28</p>
                      <p className="text-xs text-neutral-600">18%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-neutral-400 rounded-full"></div>
                      <span className="text-sm text-neutral-950">À faire</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-neutral-950">42</p>
                      <p className="text-xs text-neutral-600">27%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-system-info-blue rounded-full"></div>
                      <span className="text-sm text-neutral-950">En révision</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-neutral-950">12</p>
                      <p className="text-xs text-neutral-600">8%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Performance équipe */}
        <Section 
          title="Performance par membre" 
          subtitle="Analyse détaillée de la productivité individuelle"
        >
          <Card variant="outlined" padding="lg">
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-neutral-600">Membre</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-neutral-600">Tâches terminées</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-neutral-600">Temps moyen</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-neutral-600">Charge</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-neutral-600">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-neutral-100">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-brand-main-orange rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">MR</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-950">Marie Rodriguez</p>
                            <p className="text-xs text-neutral-600">Lead Designer</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-lg font-semibold text-neutral-950">23</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-sm text-neutral-950">2.1j</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="warning" size="sm">75%</Tag>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="success" size="sm">Excellente</Tag>
                      </td>
                    </tr>
                    
                    <tr className="border-b border-neutral-100">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-system-success-green rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">AD</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-950">Alex Dubois</p>
                            <p className="text-xs text-neutral-600">Développeur Full-Stack</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-lg font-semibold text-neutral-950">31</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-sm text-neutral-950">2.8j</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="error" size="sm">90%</Tag>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="success" size="sm">Très bonne</Tag>
                      </td>
                    </tr>
                    
                    <tr className="border-b border-neutral-100">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-brand-secondary-orange rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">SL</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-950">Sophie Leroy</p>
                            <p className="text-xs text-neutral-600">QA Engineer</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-lg font-semibold text-neutral-950">18</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-sm text-neutral-950">1.9j</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="success" size="sm">65%</Tag>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="success" size="sm">Excellente</Tag>
                      </td>
                    </tr>
                    
                    <tr>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-system-info-blue rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">MT</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-950">Marc Tremblay</p>
                            <p className="text-xs text-neutral-600">DevOps Engineer</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-lg font-semibold text-neutral-950">15</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <span className="text-sm text-neutral-950">2.3j</span>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="success" size="sm">60%</Tag>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Tag variant="warning" size="sm">Bonne</Tag>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Insights IA */}
        <Section>
          <Card variant="default" className="bg-gradient-to-r from-brand-light-orange to-brand-main-orange border-0">
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-neutral-950">
                  <h3 className="text-h5 font-semibold mb-2">📊 Insights IA sur vos données</h3>
                  <p className="text-body-s mb-4">
                    La productivité de l'équipe a augmenté de 12% ce mois. Alex Dubois montre 
                    une surcharge - nous recommandons de redistribuer 2-3 tâches pour optimiser les performances.
                  </p>
                  <div className="flex items-center gap-3">
                    <Button variant="primary" size="sm">
                      Voir recommandations
                    </Button>
                    <Button variant="ghost" size="sm" className="text-neutral-800 hover:bg-white hover:bg-opacity-20">
                      Rapport détaillé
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
