import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import LanguageSelector from './LanguageSelector';
import { 
  Shield, 
  GraduationCap, 
  Bell, 
  CheckSquare, 
  Users, 
  BarChart3, 
  Stethoscope, 
  Building,
  MapPin,
  Award,
  Smartphone,
  Globe
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const translations = {
  en: {
    title: "Smart Farming for Healthier Livestock",
    subtitle: "Empowering smallholder farmers with AI-driven insights, training, and community support for pig and poultry farming",
    joinFarmer: "Join as Farmer",
    joinVet: "Join as Veterinarian", 
    joinAuthority: "Join as Authority",
    riskAssessment: "Risk Assessment",
    riskDesc: "AI-powered health monitoring and early disease detection",
    training: "Training & Learning",
    trainingDesc: "Interactive courses and best practices for livestock management",
    alerts: "Real-time Alerts",
    alertsDesc: "Instant notifications about disease outbreaks and biosecurity",
    compliance: "Compliance Tracking",
    complianceDesc: "Easy record keeping and regulatory compliance tools",
    community: "Community Support",
    communityDesc: "Connect with farmers, vets, and experts worldwide",
    features: "Platform Features",
    mobileFirst: "Mobile-First Design",
    mobileDesc: "Optimized for smartphones with offline capabilities",
    multilingual: "Multilingual Support",
    multiDesc: "Available in multiple languages with audio guidance",
    gamified: "Gamified Learning",
    gameDesc: "Earn badges and track progress with engaging activities"
  },
  es: {
    title: "Agricultura Inteligente para Ganado más Saludable",
    subtitle: "Empoderando a pequeños agricultores con información impulsada por IA, capacitación y apoyo comunitario para la cría de cerdos y aves",
    joinFarmer: "Unirse como Agricultor",
    joinVet: "Unirse como Veterinario",
    joinAuthority: "Unirse como Autoridad",
    riskAssessment: "Evaluación de Riesgos",
    riskDesc: "Monitoreo de salud impulsado por IA y detección temprana de enfermedades",
    training: "Capacitación y Aprendizaje",
    trainingDesc: "Cursos interactivos y mejores prácticas para el manejo del ganado",
    alerts: "Alertas en Tiempo Real",
    alertsDesc: "Notificaciones instantáneas sobre brotes de enfermedades y bioseguridad",
    compliance: "Seguimiento de Cumplimiento",
    complianceDesc: "Herramientas fáciles de mantenimiento de registros y cumplimiento regulatorio",
    community: "Apoyo Comunitario",
    communityDesc: "Conecta con agricultores, veterinarios y expertos de todo el mundo",
    features: "Características de la Plataforma",
    mobileFirst: "Diseño Mobile-First",
    mobileDesc: "Optimizado para smartphones con capacidades offline",
    multilingual: "Soporte Multilingüe",
    multiDesc: "Disponible en múltiples idiomas con guía de audio",
    gamified: "Aprendizaje Gamificado",
    gameDesc: "Gana insignias y rastrea el progreso con actividades atractivas"
  },
  fr: {
    title: "Agriculture Intelligente pour un Bétail Plus Sain",
    subtitle: "Autonomiser les petits agriculteurs avec des insights pilotés par l'IA, de la formation et un soutien communautaire pour l'élevage de porcs et de volailles",
    joinFarmer: "Rejoindre en tant qu'Agriculteur",
    joinVet: "Rejoindre en tant que Vétérinaire",
    joinAuthority: "Rejoindre en tant qu'Autorité",
    riskAssessment: "Évaluation des Risques",
    riskDesc: "Surveillance de la santé pilotée par l'IA et détection précoce des maladies",
    training: "Formation et Apprentissage",
    trainingDesc: "Cours interactifs et meilleures pratiques pour la gestion du bétail",
    alerts: "Alertes en Temps Réel",
    alertsDesc: "Notifications instantanées sur les épidémies et la biosécurité",
    compliance: "Suivi de Conformité",
    complianceDesc: "Outils faciles de tenue de registres et de conformité réglementaire",
    community: "Soutien Communautaire",
    communityDesc: "Connectez-vous avec des agriculteurs, vétérinaires et experts du monde entier",
    features: "Fonctionnalités de la Plateforme",
    mobileFirst: "Design Mobile-First",
    mobileDesc: "Optimisé pour smartphones avec capacités hors ligne",
    multilingual: "Support Multilingue",
    multiDesc: "Disponible en plusieurs langues avec guide audio",
    gamified: "Apprentissage Gamifié",
    gameDesc: "Gagnez des badges et suivez les progrès avec des activités engageantes"
  },
  pt: {
    title: "Agricultura Inteligente para Gado Mais Saudável",
    subtitle: "Capacitando pequenos agricultores com insights orientados por IA, treinamento e suporte comunitário para criação de suínos e aves",
    joinFarmer: "Junte-se como Agricultor",
    joinVet: "Junte-se como Veterinário",
    joinAuthority: "Junte-se como Autoridade",
    riskAssessment: "Avaliação de Riscos",
    riskDesc: "Monitoramento de saúde orientado por IA e detecção precoce de doenças",
    training: "Treinamento e Aprendizagem",
    trainingDesc: "Cursos interativos e melhores práticas para manejo do gado",
    alerts: "Alertas em Tempo Real",
    alertsDesc: "Notificações instantâneas sobre surtos de doenças e biossegurança",
    compliance: "Rastreamento de Conformidade",
    complianceDesc: "Ferramentas fáceis de manutenção de registros e conformidade regulatória",
    community: "Suporte Comunitário",
    communityDesc: "Conecte-se com agricultores, veterinários e especialistas de todo o mundo",
    features: "Recursos da Plataforma",
    mobileFirst: "Design Mobile-First",
    mobileDesc: "Otimizado para smartphones com recursos offline",
    multilingual: "Suporte Multilíngue",
    multiDesc: "Disponível em múltiplos idiomas com orientação de áudio",
    gamified: "Aprendizagem Gamificada",
    gameDesc: "Ganhe distintivos e acompanhe o progresso com atividades envolventes"
  }
};

export default function LandingPage({ onNavigate, language, setLanguage }: LandingPageProps) {
  const t = translations[language];

  const handleRoleSelection = (role: 'farmer' | 'vet' | 'authority') => {
    localStorage.setItem('selectedRole', role);
    onNavigate('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-blue-50">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-white/80 backdrop-blur-sm border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-lg">FarmGuard</span>
        </div>
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </header>

      {/* Hero Section */}
      <section className="px-4 py-8 max-w-md mx-auto text-center">
        <div className="mb-6">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1683628004104-c602faec58ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbGl2ZXN0b2NrJTIwcGlncyUyMHBvdWx0cnl8ZW58MXx8fHwxNzU3Njc3ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Farmers with livestock"
            className="w-full h-48 object-cover rounded-2xl shadow-lg"
          />
        </div>
        
        <h1 className="text-3xl font-bold text-foreground mb-3">{t.title}</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">{t.subtitle}</p>

        {/* Role Selection Cards */}
        <div className="space-y-4 mb-8">
          <Card 
            className="bg-gradient-to-r from-primary to-green-600 text-white cursor-pointer transform transition-all duration-200 hover:scale-105 border-0 shadow-lg"
            onClick={() => handleRoleSelection('farmer')}
          >
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <span className="font-semibold text-lg">{t.joinFarmer}</span>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white border-0">
                Most Popular
              </Badge>
            </CardContent>
          </Card>

          <Card 
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white cursor-pointer transform transition-all duration-200 hover:scale-105 border-0 shadow-lg"
            onClick={() => handleRoleSelection('vet')}
          >
            <CardContent className="flex items-center gap-3 p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <span className="font-semibold text-lg">{t.joinVet}</span>
            </CardContent>
          </Card>

          <Card 
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white cursor-pointer transform transition-all duration-200 hover:scale-105 border-0 shadow-lg"
            onClick={() => handleRoleSelection('authority')}
          >
            <CardContent className="flex items-center gap-3 p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Building className="w-6 h-6" />
              </div>
              <span className="font-semibold text-lg">{t.joinAuthority}</span>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="px-4 pb-8 max-w-md mx-auto">
        <h2 className="text-xl font-semibold text-center mb-6">{t.features}</h2>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-medium text-sm mb-2">{t.riskAssessment}</h3>
              <p className="text-xs text-muted-foreground">{t.riskDesc}</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <GraduationCap className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-medium text-sm mb-2">{t.training}</h3>
              <p className="text-xs text-muted-foreground">{t.trainingDesc}</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Bell className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-medium text-sm mb-2">{t.alerts}</h3>
              <p className="text-xs text-muted-foreground">{t.alertsDesc}</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckSquare className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-medium text-sm mb-2">{t.compliance}</h3>
              <p className="text-xs text-muted-foreground">{t.complianceDesc}</p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Features */}
        <div className="space-y-3">
          <Card className="bg-gradient-to-r from-purple-100 to-pink-100 border-0">
            <CardContent className="flex items-center gap-3 p-4">
              <Smartphone className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="font-medium">{t.mobileFirst}</h3>
                <p className="text-sm text-muted-foreground">{t.mobileDesc}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-100 to-blue-100 border-0">
            <CardContent className="flex items-center gap-3 p-4">
              <Globe className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="font-medium">{t.multilingual}</h3>
                <p className="text-sm text-muted-foreground">{t.multiDesc}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-100 to-orange-100 border-0">
            <CardContent className="flex items-center gap-3 p-4">
              <Award className="w-8 h-8 text-yellow-600" />
              <div>
                <h3 className="font-medium">{t.gamified}</h3>
                <p className="text-sm text-muted-foreground">{t.gameDesc}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t p-4 text-center">
        <p className="text-xs text-muted-foreground">
          © 2024 FarmGuard • Empowering Smallholder Farmers Worldwide
        </p>
      </footer>
    </div>
  );
}