import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import BottomNavigation from "./BottomNavigation";
import {
  ArrowLeft,
  Shield,
  Users,
  Globe,
  Award,
  Heart,
  Target,
  ExternalLink,
  Download,
  Calendar,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

type Language = "en" | "es" | "fr" | "pt";

interface AboutPageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    about: "About & Resources",
    mission: "Our Mission",
    partners: "Our Partners",
    resources: "Resources",
    timeline: "Project Timeline",
    missionStatement:
      "Empowering smallholder farmers worldwide with AI-driven insights, training, and community support for healthier livestock and sustainable farming practices.",
    visionTitle: "Our Vision",
    visionStatement:
      "A world where every farmer has access to the knowledge and tools needed for successful, sustainable livestock farming.",
    valuesTitle: "Our Values",
    values: [
      "Farmer-first approach",
      "Scientific accuracy",
      "Community collaboration",
      "Accessibility for all",
      "Sustainable practices",
    ],
    impactTitle: "Our Impact",
    farmersReached: "Farmers Reached",
    outbreaksPrevented: "Outbreaks Prevented",
    trainingHours: "Training Hours Delivered",
    countriesServed: "Countries Served",
    downloadPoster: "Download Poster",
    downloadGuide: "Download Guide",
    viewOnline: "View Online",
    officialGuidelines: "Official Livestock Guidelines",
    bestPractices: "Best Practices Manual",
    emergencyProcedures: "Emergency Procedures",
    vaccationSchedules: "Vaccination Schedules",
    teamTitle: "Our Team",
    contactUs: "Contact Us",
    followUs: "Follow Us",
  },
  es: {
    about: "Acerca de y Recursos",
    mission: "Nuestra Misión",
    partners: "Nuestros Socios",
    resources: "Recursos",
    timeline: "Cronología del Proyecto",
    missionStatement:
      "Empoderando a pequeños agricultores en todo el mundo con información impulsada por IA, capacitación y apoyo comunitario para ganado más saludable y prácticas agrícolas sostenibles.",
    visionTitle: "Nuestra Visión",
    visionStatement:
      "Un mundo donde cada agricultor tenga acceso al conocimiento y herramientas necesarias para una ganadería exitosa y sostenible.",
    valuesTitle: "Nuestros Valores",
    values: [
      "Enfoque centrado en el agricultor",
      "Precisión científica",
      "Colaboración comunitaria",
      "Accesibilidad para todos",
      "Prácticas sostenibles",
    ],
    impactTitle: "Nuestro Impacto",
    farmersReached: "Agricultores Alcanzados",
    outbreaksPrevented: "Brotes Prevenidos",
    trainingHours: "Horas de Capacitación",
    countriesServed: "Países Atendidos",
    downloadPoster: "Descargar Póster",
    downloadGuide: "Descargar Guía",
    viewOnline: "Ver en Línea",
    officialGuidelines: "Directrices Oficiales de Ganadería",
    bestPractices: "Manual de Mejores Prácticas",
    emergencyProcedures: "Procedimientos de Emergencia",
    vaccationSchedules: "Cronogramas de Vacunación",
    teamTitle: "Nuestro Equipo",
    contactUs: "Contáctanos",
    followUs: "Síguenos",
  },
  fr: {
    about: "À Propos et Ressources",
    mission: "Notre Mission",
    partners: "Nos Partenaires",
    resources: "Ressources",
    timeline: "Chronologie du Projet",
    missionStatement:
      "Autonomiser les petits agriculteurs du monde entier avec des informations pilotées par l'IA, de la formation et un soutien communautaire pour un bétail plus sain et des pratiques agricoles durables.",
    visionTitle: "Notre Vision",
    visionStatement:
      "Un monde où chaque agriculteur a accès aux connaissances et outils nécessaires pour un élevage réussi et durable.",
    valuesTitle: "Nos Valeurs",
    values: [
      "Approche centrée sur l'agriculteur",
      "Précision scientifique",
      "Collaboration communautaire",
      "Accessibilité pour tous",
      "Pratiques durables",
    ],
    impactTitle: "Notre Impact",
    farmersReached: "Agriculteurs Atteints",
    outbreaksPrevented: "Épidémies Prévenues",
    trainingHours: "Heures de Formation",
    countriesServed: "Pays Desservis",
    downloadPoster: "Télécharger Affiche",
    downloadGuide: "Télécharger Guide",
    viewOnline: "Voir en Ligne",
    officialGuidelines: "Directives Officielles d'Élevage",
    bestPractices: "Manuel des Meilleures Pratiques",
    emergencyProcedures: "Procédures d'Urgence",
    vaccationSchedules: "Calendriers de Vaccination",
    teamTitle: "Notre Équipe",
    contactUs: "Nous Contacter",
    followUs: "Nous Suivre",
  },
  pt: {
    about: "Sobre e Recursos",
    mission: "Nossa Missão",
    partners: "Nossos Parceiros",
    resources: "Recursos",
    timeline: "Cronologia do Projeto",
    missionStatement:
      "Capacitando pequenos agricultores em todo o mundo com insights orientados por IA, treinamento e suporte comunitário para gado mais saudável e práticas agrícolas sustentáveis.",
    visionTitle: "Nossa Visão",
    visionStatement:
      "Um mundo onde cada agricultor tenha acesso ao conhecimento e ferramentas necessárias para pecuária bem-sucedida e sustentável.",
    valuesTitle: "Nossos Valores",
    values: [
      "Abordagem centrada no agricultor",
      "Precisão científica",
      "Colaboração comunitária",
      "Acessibilidade para todos",
      "Práticas sustentáveis",
    ],
    impactTitle: "Nosso Impacto",
    farmersReached: "Agricultores Alcançados",
    outbreaksPrevented: "Surtos Prevenidos",
    trainingHours: "Horas de Treinamento",
    countriesServed: "Países Atendidos",
    downloadPoster: "Baixar Pôster",
    downloadGuide: "Baixar Guia",
    viewOnline: "Ver Online",
    officialGuidelines: "Diretrizes Oficiais de Pecuária",
    bestPractices: "Manual de Melhores Práticas",
    emergencyProcedures: "Procedimentos de Emergência",
    vaccationSchedules: "Cronogramas de Vacinação",
    teamTitle: "Nossa Equipe",
    contactUs: "Entre em Contato",
    followUs: "Nos Siga",
  },
};

export default function AboutPage({
  onNavigate,
  language,
}: AboutPageProps) {
  const t = translations[language];

  const partners = [
    {
      name: "WHO",
      logo: "🏥",
      description: "World Health Organization",
    },
    {
      name: "FAO",
      logo: "🌾",
      description: "Food and Agriculture Organization",
    },
    {
      name: "Local Universities",
      logo: "🎓",
      description: "Research institutions",
    },
    {
      name: "Government Agencies",
      logo: "🏛️",
      description: "Agricultural departments",
    },
    {
      name: "NGOs",
      logo: "🤝",
      description: "Non-profit organizations",
    },
    {
      name: "Tech Partners",
      logo: "💻",
      description: "Technology companies",
    },
  ];

  const timeline = [
    {
      year: "2024",
      quarter: "Q1",
      title: "Platform Launch",
      description:
        "Initial launch with core features for farmers",
      status: "completed",
    },
    {
      year: "2024",
      quarter: "Q2",
      title: "Community Features",
      description: "Added community forums and expert network",
      status: "completed",
    },
    {
      year: "2024",
      quarter: "Q3",
      title: "AI Integration",
      description: "Implemented AI-powered risk assessment",
      status: "completed",
    },
    {
      year: "2024",
      quarter: "Q4",
      title: "Multi-language Support",
      description: "Added support for multiple languages",
      status: "current",
    },
    {
      year: "2025",
      quarter: "Q1",
      title: "IoT Integration",
      description: "Connect with farm sensors and devices",
      status: "planned",
    },
    {
      year: "2025",
      quarter: "Q2",
      title: "Global Expansion",
      description: "Expand to new countries and regions",
      status: "planned",
    },
  ];

  const impactStats = [
    { number: "50K+", label: t.farmersReached, icon: Users },
    {
      number: "127",
      label: t.outbreaksPrevented,
      icon: Shield,
    },
    {
      number: "240K",
      label: t.trainingHours,
      icon: TrendingUp,
    },
    { number: "15", label: t.countriesServed, icon: Globe },
  ];

  const resources = [
    {
      title: t.officialGuidelines,
      description:
        "Government-approved livestock management guidelines",
      type: "PDF",
      size: "2.4 MB",
      language: "Multiple",
    },
    {
      title: t.bestPractices,
      description:
        "Comprehensive manual for sustainable farming",
      type: "PDF",
      size: "5.1 MB",
      language: "Multiple",
    },
    {
      title: t.emergencyProcedures,
      description: "Step-by-step emergency response procedures",
      type: "Poster",
      size: "1.2 MB",
      language: "Multiple",
    },
    {
      title: t.vaccationSchedules,
      description:
        "Recommended vaccination schedules by region",
      type: "Chart",
      size: "800 KB",
      language: "Multiple",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("farmer-dashboard")}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-semibold">{t.about}</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* Mission Section */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-green-100">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl">
                {t.mission}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t.missionStatement}
            </p>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium">
                Made with care for farmers worldwide
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Vision & Values */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle>{t.visionTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              {t.visionStatement}
            </p>

            <h3 className="font-semibold mb-3">
              {t.valuesTitle}
            </h3>
            <div className="space-y-2">
              {t.values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">{value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Impact Statistics */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              {t.impactTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {impactStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {stat.number}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Partners */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle>{t.partners}</CardTitle>
            <CardDescription>
              Working together for better farming
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {partners.map((partner, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-2 text-2xl">
                    {partner.logo}
                  </div>
                  <p className="text-xs font-medium">
                    {partner.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {partner.description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              {t.timeline}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {timeline.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      milestone.status === "completed"
                        ? "bg-green-500 text-white"
                        : milestone.status === "current"
                          ? "bg-orange-500 text-white"
                          : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {milestone.status === "completed" && (
                      <CheckCircle className="w-4 h-4" />
                    )}
                    {milestone.status === "current" && (
                      <TrendingUp className="w-4 h-4" />
                    )}
                    {milestone.status === "planned" && (
                      <Calendar className="w-4 h-4" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">
                        {milestone.title}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-xs"
                      >
                        {milestone.year} {milestone.quarter}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resources Library */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-green-500" />
              {t.resources}
            </CardTitle>
            <CardDescription>
              Downloadable guides and materials
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="border rounded-lg p-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Download className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm mb-1">
                      {resource.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">
                      {resource.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{resource.type}</span>
                      <span>{resource.size}</span>
                      <span>{resource.language}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="sm" variant="outline">
                      <Download className="w-3 h-3 mr-1" />
                      {t.downloadPoster}
                    </Button>
                    <Button size="sm" variant="ghost">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      {t.viewOnline}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-green-50">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold mb-2">
              {t.contactUs}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Have questions or suggestions? We'd love to hear
              from you!
            </p>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <ExternalLink className="w-4 h-4 mr-1" />
                Website
              </Button>
              <Button variant="outline" className="flex-1">
                <Users className="w-4 h-4 mr-1" />
                {t.followUs}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              © 2024 FarmGuard • Made with ❤️ for farmers
              worldwide
            </p>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation
        currentPage="about"
        onNavigate={onNavigate}
        userRole="farmer"
      />
    </div>
  );
}