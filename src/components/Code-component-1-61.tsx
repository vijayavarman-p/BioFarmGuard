import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import BottomNavigation from './BottomNavigation';
import { 
  Building, 
  MapPin, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Shield, 
  BarChart3,
  Bell,
  Download,
  Upload,
  Settings,
  Calendar,
  FileText,
  Target,
  Activity,
  Globe,
  LogOut
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
  language: Language;
  onLogout: () => void;
}

const translations = {
  en: {
    dashboard: "Authority Dashboard",
    overview: "Overview",
    farmers: "Farmers",
    reports: "Reports",
    settings: "Settings",
    totalFarmers: "Total Farmers",
    activeFarms: "Active Farms",
    riskAlerts: "Risk Alerts",
    complianceRate: "Compliance Rate",
    recentAlerts: "Recent Alerts",
    farmerReports: "Farmer Reports",
    riskDistribution: "Risk Distribution",
    regionalStats: "Regional Statistics",
    sendAlert: "Send Alert",
    uploadTraining: "Upload Training",
    downloadReports: "Download Reports",
    viewMap: "View Map",
    highRisk: "High Risk",
    mediumRisk: "Medium Risk",
    lowRisk: "Low Risk",
    compliant: "Compliant",
    nonCompliant: "Non-Compliant",
    logout: "Logout"
  },
  es: {
    dashboard: "Panel de Autoridad",
    overview: "Resumen",
    farmers: "Agricultores",
    reports: "Reportes",
    settings: "Configuración",
    totalFarmers: "Total de Agricultores",
    activeFarms: "Granjas Activas",
    riskAlerts: "Alertas de Riesgo",
    complianceRate: "Tasa de Cumplimiento",
    recentAlerts: "Alertas Recientes",
    farmerReports: "Reportes de Agricultores",
    riskDistribution: "Distribución de Riesgos",
    regionalStats: "Estadísticas Regionales",
    sendAlert: "Enviar Alerta",
    uploadTraining: "Subir Capacitación",
    downloadReports: "Descargar Reportes",
    viewMap: "Ver Mapa",
    highRisk: "Riesgo Alto",
    mediumRisk: "Riesgo Medio",
    lowRisk: "Riesgo Bajo",
    compliant: "Cumple",
    nonCompliant: "No Cumple",
    logout: "Cerrar Sesión"
  },
  fr: {
    dashboard: "Tableau de Bord Autorité",
    overview: "Aperçu",
    farmers: "Agriculteurs",
    reports: "Rapports",
    settings: "Paramètres",
    totalFarmers: "Total des Agriculteurs",
    activeFarms: "Fermes Actives",
    riskAlerts: "Alertes de Risque",
    complianceRate: "Taux de Conformité",
    recentAlerts: "Alertes Récentes",
    farmerReports: "Rapports d'Agriculteurs",
    riskDistribution: "Distribution des Risques",
    regionalStats: "Statistiques Régionales",
    sendAlert: "Envoyer une Alerte",
    uploadTraining: "Télécharger Formation",
    downloadReports: "Télécharger Rapports",
    viewMap: "Voir la Carte",
    highRisk: "Risque Élevé",
    mediumRisk: "Risque Moyen",
    lowRisk: "Risque Faible",
    compliant: "Conforme",
    nonCompliant: "Non Conforme",
    logout: "Déconnexion"
  },
  pt: {
    dashboard: "Painel da Autoridade",
    overview: "Visão Geral",
    farmers: "Agricultores",
    reports: "Relatórios",
    settings: "Configurações",
    totalFarmers: "Total de Agricultores",
    activeFarms: "Fazendas Ativas",
    riskAlerts: "Alertas de Risco",
    complianceRate: "Taxa de Conformidade",
    recentAlerts: "Alertas Recentes",
    farmerReports: "Relatórios de Agricultores",
    riskDistribution: "Distribuição de Riscos",
    regionalStats: "Estatísticas Regionais",
    sendAlert: "Enviar Alerta",
    uploadTraining: "Enviar Treinamento",
    downloadReports: "Baixar Relatórios",
    viewMap: "Ver Mapa",
    highRisk: "Risco Alto",
    mediumRisk: "Risco Médio",
    lowRisk: "Risco Baixo",
    compliant: "Conforme",
    nonCompliant: "Não Conforme",
    logout: "Sair"
  }
};

export default function AdminDashboard({ onNavigate, language, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const t = translations[language];

  // Mock data for demonstration
  const stats = {
    totalFarmers: 1247,
    activeFarms: 892,
    riskAlerts: 23,
    complianceRate: 87
  };

  const recentAlerts = [
    {
      id: 1,
      type: 'disease',
      severity: 'high',
      location: 'São Paulo Region',
      farmers: 156,
      time: '2 hours ago',
      title: 'African Swine Fever Outbreak'
    },
    {
      id: 2,
      type: 'compliance',
      severity: 'medium',
      location: 'Minas Gerais',
      farmers: 45,
      time: '4 hours ago',
      title: 'Low Vaccination Compliance'
    },
    {
      id: 3,
      type: 'weather',
      severity: 'low',
      location: 'Regional',
      farmers: 320,
      time: '6 hours ago',
      title: 'Severe Weather Warning'
    }
  ];

  const riskDistribution = [
    { level: 'High', count: 89, percentage: 10, color: 'bg-red-500' },
    { level: 'Medium', count: 267, percentage: 30, color: 'bg-yellow-500' },
    { level: 'Low', count: 536, percentage: 60, color: 'bg-green-500' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-white border-b px-4 py-4">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <Building className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">{t.dashboard}</h1>
              <p className="text-sm text-muted-foreground">Administrator Panel</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onLogout}>
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Quick Stats */}
        <div className="p-4 bg-gradient-to-br from-orange-50 to-blue-50">
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-0 shadow-md">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-primary">{stats.totalFarmers.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">{t.totalFarmers}</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-green-600">{stats.activeFarms.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">{t.activeFarms}</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-red-600">{stats.riskAlerts}</div>
                <div className="text-xs text-muted-foreground">{t.riskAlerts}</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-blue-600">{stats.complianceRate}%</div>
                <div className="text-xs text-muted-foreground">{t.complianceRate}</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview" className="text-xs">
              <Activity className="w-4 h-4 mr-1" />
              {t.overview}
            </TabsTrigger>
            <TabsTrigger value="farmers" className="text-xs">
              <Users className="w-4 h-4 mr-1" />
              {t.farmers}
            </TabsTrigger>
            <TabsTrigger value="reports" className="text-xs">
              <FileText className="w-4 h-4 mr-1" />
              {t.reports}
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-xs">
              <Settings className="w-4 h-4 mr-1" />
              {t.settings}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Map Placeholder */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-orange-500" />
                  {t.regionalStats}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-40 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Interactive Farm Map</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      {t.viewMap}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-red-500" />
                  {t.recentAlerts}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentAlerts.map(alert => (
                  <div key={alert.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className={`w-8 h-8 ${getSeverityColor(alert.severity)} rounded-full flex items-center justify-center`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{alert.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{alert.location}</span>
                        <span>•</span>
                        <span>{alert.farmers} farmers affected</span>
                        <span>•</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Risk Distribution */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-500" />
                  {t.riskDistribution}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {riskDistribution.map((risk, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{risk.level} Risk</span>
                      <span>{risk.count} farms ({risk.percentage}%)</span>
                    </div>
                    <Progress value={risk.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="farmers" className="space-y-4">
            {/* Farmer Stats */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>{t.farmerReports}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Active Farmers</span>
                    <Badge className="bg-green-100 text-green-700 border-0">892</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Compliant Farms</span>
                    <Badge className="bg-blue-100 text-blue-700 border-0">778</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Risk Assessments Completed</span>
                    <Badge className="bg-orange-100 text-orange-700 border-0">1,156</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Training Modules Completed</span>
                    <Badge className="bg-purple-100 text-purple-700 border-0">2,341</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Regions */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Top Performing Regions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { region: 'São Paulo', compliance: 94, farmers: 312 },
                    { region: 'Minas Gerais', compliance: 91, farmers: 256 },
                    { region: 'Rio Grande do Sul', compliance: 88, farmers: 198 },
                    { region: 'Paraná', compliance: 85, farmers: 176 }
                  ].map((region, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{region.region}</p>
                        <p className="text-sm text-muted-foreground">{region.farmers} farmers</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700 border-0">
                        {region.compliance}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            {/* Export Options */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Export Reports</CardTitle>
                <CardDescription>Download compliance and activity reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Monthly Compliance Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Risk Assessment Summary
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Training Progress Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Disease Surveillance Data
                </Button>
              </CardContent>
            </Card>

            {/* Recent Reports */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Recent Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Weekly Summary - Dec 2024', date: '2 days ago', size: '2.4 MB' },
                    { name: 'Monthly Compliance - Nov 2024', date: '1 week ago', size: '5.1 MB' },
                    { name: 'Risk Assessment Q4 2024', date: '2 weeks ago', size: '8.7 MB' }
                  ].map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{report.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{report.date}</span>
                          <span>•</span>
                          <span>{report.size}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            {/* Admin Actions */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Administrative Actions</CardTitle>
                <CardDescription>Manage platform content and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-red-500 hover:bg-red-600 text-white">
                  <Bell className="w-4 h-4 mr-2" />
                  {t.sendAlert}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  {t.uploadTraining}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Manage Guidelines
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  User Management
                </Button>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Platform Status</span>
                    <Badge className="bg-green-100 text-green-700 border-0">Online</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Last Backup</span>
                    <span className="text-sm text-muted-foreground">2 hours ago</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Active Sessions</span>
                    <span className="text-sm text-muted-foreground">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Database Health</span>
                    <Badge className="bg-green-100 text-green-700 border-0">Healthy</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation 
        currentPage="admin-dashboard" 
        onNavigate={onNavigate} 
        userRole="authority" 
      />
    </div>
  );
}