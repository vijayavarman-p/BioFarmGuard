import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import BottomNavigation from './BottomNavigation';
import { 
  Shield, 
  Bell, 
  TrendingUp, 
  Award, 
  Calendar, 
  BarChart3, 
  BookOpen, 
  Plus,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Settings
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';
type UserRole = 'farmer' | 'vet' | 'authority' | null;

interface FarmerDashboardProps {
  onNavigate: (page: string) => void;
  userRole: UserRole;
  language: Language;
  onLogout: () => void;
}

const translations = {
  en: {
    welcome: "Welcome back",
    farmStatus: "Farm Health Status",
    riskScore: "Risk Score",
    low: "Low",
    medium: "Medium",
    high: "High",
    latestAlerts: "Latest Alerts",
    noOutbreaks: "No disease outbreaks in your area",
    checkBiosecurity: "Check biosecurity protocols",
    complianceProgress: "Compliance Progress",
    dailyTasks: "Daily Tasks Completed",
    trainingRecommended: "Training Recommended",
    pigManagement: "Pig Management Basics",
    poultryHealth: "Poultry Health & Safety",
    quickActions: "Quick Actions",
    takeAssessment: "Take Assessment",
    updateRecords: "Update Records",
    reportAnimal: "Report Animal",
    badges: "Your Badges",
    earlyAdopter: "Early Adopter",
    compliantFarmer: "Compliant Farmer",
    healthChampion: "Health Champion",
    viewAllBadges: "View All Badges",
    weatherAlert: "Weather Alert",
    heavyRainExpected: "Heavy rain expected tomorrow",
    recentActivity: "Recent Activity",
    completedTraining: "Completed Pig Vaccination training",
    updatedRecords: "Updated livestock records",
    passedAssessment: "Passed biosecurity assessment"
  },
  es: {
    welcome: "Bienvenido de nuevo",
    farmStatus: "Estado de Salud de la Granja",
    riskScore: "Puntuación de Riesgo",
    low: "Bajo",
    medium: "Medio",
    high: "Alto",
    latestAlerts: "Últimas Alertas",
    noOutbreaks: "Sin brotes de enfermedades en tu área",
    checkBiosecurity: "Verificar protocolos de bioseguridad",
    complianceProgress: "Progreso de Cumplimiento",
    dailyTasks: "Tareas Diarias Completadas",
    trainingRecommended: "Entrenamiento Recomendado",
    pigManagement: "Fundamentos de Manejo de Cerdos",
    poultryHealth: "Salud y Seguridad Avícola",
    quickActions: "Acciones Rápidas",
    takeAssessment: "Hacer Evaluación",
    updateRecords: "Actualizar Registros",
    reportAnimal: "Reportar Animal",
    badges: "Tus Insignias",
    earlyAdopter: "Adoptante Temprano",
    compliantFarmer: "Agricultor Cumplidor",
    healthChampion: "Campeón de Salud",
    viewAllBadges: "Ver Todas las Insignias",
    weatherAlert: "Alerta Meteorológica",
    heavyRainExpected: "Se espera lluvia intensa mañana",
    recentActivity: "Actividad Reciente",
    completedTraining: "Completó entrenamiento de Vacunación de Cerdos",
    updatedRecords: "Actualizó registros de ganado",
    passedAssessment: "Aprobó evaluación de bioseguridad"
  },
  fr: {
    welcome: "Bon retour",
    farmStatus: "État de Santé de la Ferme",
    riskScore: "Score de Risque",
    low: "Faible",
    medium: "Moyen",
    high: "Élevé",
    latestAlerts: "Dernières Alertes",
    noOutbreaks: "Aucune épidémie dans votre région",
    checkBiosecurity: "Vérifier les protocoles de biosécurité",
    complianceProgress: "Progrès de Conformité",
    dailyTasks: "Tâches Quotidiennes Terminées",
    trainingRecommended: "Formation Recommandée",
    pigManagement: "Bases de Gestion Porcine",
    poultryHealth: "Santé et Sécurité Avicole",
    quickActions: "Actions Rapides",
    takeAssessment: "Faire l'Évaluation",
    updateRecords: "Mettre à Jour les Registres",
    reportAnimal: "Signaler un Animal",
    badges: "Vos Badges",
    earlyAdopter: "Adopteur Précoce",
    compliantFarmer: "Agriculteur Conforme",
    healthChampion: "Champion de la Santé",
    viewAllBadges: "Voir Tous les Badges",
    weatherAlert: "Alerte Météo",
    heavyRainExpected: "Fortes pluies attendues demain",
    recentActivity: "Activité Récente",
    completedTraining: "Formation en vaccination porcine terminée",
    updatedRecords: "Registres de bétail mis à jour",
    passedAssessment: "Évaluation de biosécurité réussie"
  },
  pt: {
    welcome: "Bem-vindo de volta",
    farmStatus: "Status de Saúde da Fazenda",
    riskScore: "Pontuação de Risco",
    low: "Baixo",
    medium: "Médio",
    high: "Alto",
    latestAlerts: "Últimos Alertas",
    noOutbreaks: "Nenhum surto de doença na sua área",
    checkBiosecurity: "Verificar protocolos de biossegurança",
    complianceProgress: "Progresso de Conformidade",
    dailyTasks: "Tarefas Diárias Concluídas",
    trainingRecommended: "Treinamento Recomendado",
    pigManagement: "Fundamentos de Manejo Suíno",
    poultryHealth: "Saúde e Segurança Avícola",
    quickActions: "Ações Rápidas",
    takeAssessment: "Fazer Avaliação",
    updateRecords: "Atualizar Registros",
    reportAnimal: "Reportar Animal",
    badges: "Suas Medalhas",
    earlyAdopter: "Adotante Inicial",
    compliantFarmer: "Fazendeiro Conforme",
    healthChampion: "Campeão da Saúde",
    viewAllBadges: "Ver Todas as Medalhas",
    weatherAlert: "Alerta Meteorológico",
    heavyRainExpected: "Chuva forte esperada amanhã",
    recentActivity: "Atividade Recente",
    completedTraining: "Concluiu treinamento de Vacinação Suína",
    updatedRecords: "Atualizou registros do gado",
    passedAssessment: "Passou na avaliação de biossegurança"
  }
};

export default function FarmerDashboard({ onNavigate, userRole, language, onLogout }: FarmerDashboardProps) {
  const t = translations[language];

  const riskScore = 25; // Demo value
  const complianceProgress = 78; // Demo value

  const getRiskColor = (score: number) => {
    if (score < 30) return { color: 'text-green-600', bg: 'bg-green-100', label: t.low };
    if (score < 70) return { color: 'text-yellow-600', bg: 'bg-yellow-100', label: t.medium };
    return { color: 'text-red-600', bg: 'bg-red-100', label: t.high };
  };

  const riskData = getRiskColor(riskScore);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-white border-b px-4 py-4">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <div>
            <h1 className="text-xl font-semibold">{t.welcome}, João!</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>São Paulo, Brazil</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('profile')}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* Farm Status Card */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-blue-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{t.farmStatus}</CardTitle>
              <Shield className="w-6 h-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">{t.riskScore}</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{riskScore}</span>
                  <Badge className={`${riskData.bg} ${riskData.color} border-0`}>
                    {riskData.label}
                  </Badge>
                </div>
              </div>
              <div className={`w-16 h-16 ${riskData.bg} rounded-full flex items-center justify-center`}>
                <TrendingUp className={`w-8 h-8 ${riskData.color}`} />
              </div>
            </div>
            <Progress value={100 - riskScore} className="h-2" />
          </CardContent>
        </Card>

        {/* Latest Alerts */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-orange-500" />
              <CardTitle className="text-lg">{t.latestAlerts}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium">{t.noOutbreaks}</p>
                <p className="text-xs text-muted-foreground">Last updated 2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium">{t.weatherAlert}</p>
                <p className="text-xs text-muted-foreground">{t.heavyRainExpected}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compliance Progress */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{t.complianceProgress}</CardTitle>
              <span className="text-2xl font-bold text-primary">{complianceProgress}%</span>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={complianceProgress} className="h-3 mb-3" />
            <p className="text-sm text-muted-foreground">{t.dailyTasks}</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onNavigate('compliance')}
              className="mt-3 w-full"
            >
              View Details
            </Button>
          </CardContent>
        </Card>

        {/* Training Recommendations */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-500" />
              <CardTitle className="text-lg">{t.trainingRecommended}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                 onClick={() => onNavigate('training')}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{t.pigManagement}</p>
                  <p className="text-xs text-muted-foreground">30 min • Beginner</p>
                </div>
              </div>
            </div>
            
            <div className="p-3 border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                 onClick={() => onNavigate('training')}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{t.poultryHealth}</p>
                  <p className="text-xs text-muted-foreground">45 min • Intermediate</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">{t.quickActions}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant="outline"
                onClick={() => onNavigate('risk-assessment')}
                className="h-20 flex flex-col gap-1 p-2"
              >
                <BarChart3 className="w-6 h-6" />
                <span className="text-xs text-center">{t.takeAssessment}</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => onNavigate('compliance')}
                className="h-20 flex flex-col gap-1 p-2"
              >
                <Calendar className="w-6 h-6" />
                <span className="text-xs text-center">{t.updateRecords}</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => onNavigate('alerts')}
                className="h-20 flex flex-col gap-1 p-2"
              >
                <Plus className="w-6 h-6" />
                <span className="text-xs text-center">{t.reportAnimal}</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{t.badges}</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary">
                {t.viewAllBadges}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-2">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs">{t.earlyAdopter}</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs">{t.compliantFarmer}</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mb-2">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs">{t.healthChampion}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation 
        currentPage="farmer-dashboard" 
        onNavigate={onNavigate} 
        userRole={userRole} 
      />
    </div>
  );
}