import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Check, 
  X, 
  AlertTriangle, 
  CheckCircle, 
  Download,
  Share,
  BarChart3,
  Shield,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface RiskAssessmentPageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    riskAssessment: "Risk Assessment",
    farmHealthCheck: "Farm Health Check",
    question: "Question",
    of: "of",
    yes: "Yes",
    no: "No",
    next: "Next",
    previous: "Previous",
    complete: "Complete Assessment",
    riskScore: "Your Risk Score",
    low: "Low Risk",
    medium: "Medium Risk", 
    high: "High Risk",
    recommendations: "Recommendations",
    downloadReport: "Download Report",
    shareResults: "Share Results",
    startNewAssessment: "Start New Assessment",
    wellDone: "Well Done!",
    assessmentComplete: "Assessment Complete",
    questions: [
      "Do you have proper biosecurity measures in place?",
      "Are your animals vaccinated according to schedule?",
      "Do you regularly clean and disinfect facilities?",
      "Have you noticed any sick animals recently?",
      "Do you keep new animals separated for quarantine?",
      "Are your feed storage areas secure and clean?",
      "Do you have access to veterinary services?",
      "Are your workers trained in animal health protocols?"
    ],
    lowRiskRecommendations: [
      "Continue your excellent practices",
      "Regular monitoring and maintenance",
      "Stay updated with latest guidelines"
    ],
    mediumRiskRecommendations: [
      "Improve biosecurity protocols",
      "Schedule veterinary consultation",
      "Review vaccination schedules",
      "Enhance cleaning procedures"
    ],
    highRiskRecommendations: [
      "Immediate veterinary consultation required",
      "Implement emergency biosecurity measures",
      "Isolate potentially affected animals",
      "Contact local authorities"
    ]
  },
  es: {
    riskAssessment: "Evaluación de Riesgos",
    farmHealthCheck: "Chequeo de Salud de la Granja",
    question: "Pregunta",
    of: "de",
    yes: "Sí",
    no: "No",
    next: "Siguiente",
    previous: "Anterior",
    complete: "Completar Evaluación",
    riskScore: "Tu Puntuación de Riesgo",
    low: "Riesgo Bajo",
    medium: "Riesgo Medio",
    high: "Riesgo Alto",
    recommendations: "Recomendaciones",
    downloadReport: "Descargar Reporte",
    shareResults: "Compartir Resultados",
    startNewAssessment: "Comenzar Nueva Evaluación",
    wellDone: "¡Bien Hecho!",
    assessmentComplete: "Evaluación Completa",
    questions: [
      "¿Tienes medidas de bioseguridad adecuadas implementadas?",
      "¿Están tus animales vacunados según el cronograma?",
      "¿Limpias y desinfectas las instalaciones regularmente?",
      "¿Has notado algún animal enfermo recientemente?",
      "¿Mantienes los animales nuevos separados en cuarentena?",
      "¿Están tus áreas de almacenamiento de alimento seguras y limpias?",
      "¿Tienes acceso a servicios veterinarios?",
      "¿Están tus trabajadores entrenados en protocolos de salud animal?"
    ],
    lowRiskRecommendations: [
      "Continúa con tus excelentes prácticas",
      "Monitoreo y mantenimiento regular",
      "Mantente actualizado con las últimas directrices"
    ],
    mediumRiskRecommendations: [
      "Mejora los protocolos de bioseguridad",
      "Programa consulta veterinaria",
      "Revisa cronogramas de vacunación",
      "Mejora los procedimientos de limpieza"
    ],
    highRiskRecommendations: [
      "Se requiere consulta veterinaria inmediata",
      "Implementa medidas de bioseguridad de emergencia",
      "Aísla animales potencialmente afectados",
      "Contacta autoridades locales"
    ]
  },
  fr: {
    riskAssessment: "Évaluation des Risques",
    farmHealthCheck: "Vérification de Santé de la Ferme",
    question: "Question",
    of: "de",
    yes: "Oui",
    no: "Non",
    next: "Suivant",
    previous: "Précédent",
    complete: "Terminer l'Évaluation",
    riskScore: "Votre Score de Risque",
    low: "Risque Faible",
    medium: "Risque Moyen",
    high: "Risque Élevé",
    recommendations: "Recommandations",
    downloadReport: "Télécharger le Rapport",
    shareResults: "Partager les Résultats",
    startNewAssessment: "Commencer Nouvelle Évaluation",
    wellDone: "Bien Joué!",
    assessmentComplete: "Évaluation Terminée",
    questions: [
      "Avez-vous des mesures de biosécurité appropriées en place?",
      "Vos animaux sont-ils vaccinés selon le calendrier?",
      "Nettoyez-vous et désinfectez-vous régulièrement les installations?",
      "Avez-vous remarqué des animaux malades récemment?",
      "Gardez-vous les nouveaux animaux séparés en quarantaine?",
      "Vos zones de stockage d'aliments sont-elles sécurisées et propres?",
      "Avez-vous accès aux services vétérinaires?",
      "Vos travailleurs sont-ils formés aux protocoles de santé animale?"
    ],
    lowRiskRecommendations: [
      "Continuez vos excellentes pratiques",
      "Surveillance et maintenance régulières",
      "Restez à jour avec les dernières directives"
    ],
    mediumRiskRecommendations: [
      "Améliorez les protocoles de biosécurité",
      "Planifiez une consultation vétérinaire",
      "Révisez les calendriers de vaccination",
      "Améliorez les procédures de nettoyage"
    ],
    highRiskRecommendations: [
      "Consultation vétérinaire immédiate requise",
      "Implémentez des mesures de biosécurité d'urgence",
      "Isolez les animaux potentiellement affectés",
      "Contactez les autorités locales"
    ]
  },
  pt: {
    riskAssessment: "Avaliação de Riscos",
    farmHealthCheck: "Verificação de Saúde da Fazenda",
    question: "Pergunta",
    of: "de",
    yes: "Sim",
    no: "Não",
    next: "Próximo",
    previous: "Anterior",
    complete: "Completar Avaliação",
    riskScore: "Sua Pontuação de Risco",
    low: "Risco Baixo",
    medium: "Risco Médio",
    high: "Risco Alto",
    recommendations: "Recomendações",
    downloadReport: "Baixar Relatório",
    shareResults: "Compartilhar Resultados",
    startNewAssessment: "Iniciar Nova Avaliação",
    wellDone: "Muito Bem!",
    assessmentComplete: "Avaliação Completa",
    questions: [
      "Você tem medidas de biossegurança adequadas implementadas?",
      "Seus animais estão vacinados conforme cronograma?",
      "Você limpa e desinfeta as instalações regularmente?",
      "Você notou algum animal doente recentemente?",
      "Você mantém novos animais separados em quarentena?",
      "Suas áreas de armazenamento de ração estão seguras e limpas?",
      "Você tem acesso a serviços veterinários?",
      "Seus trabalhadores são treinados em protocolos de saúde animal?"
    ],
    lowRiskRecommendations: [
      "Continue suas excelentes práticas",
      "Monitoramento e manutenção regulares",
      "Mantenha-se atualizado com as diretrizes mais recentes"
    ],
    mediumRiskRecommendations: [
      "Melhore os protocolos de biossegurança",
      "Agende consulta veterinária",
      "Revise cronogramas de vacinação",
      "Melhore os procedimentos de limpeza"
    ],
    highRiskRecommendations: [
      "Consulta veterinária imediata necessária",
      "Implemente medidas de biossegurança de emergência",
      "Isole animais potencialmente afetados",
      "Contate autoridades locais"
    ]
  }
};

export default function RiskAssessmentPage({ onNavigate, language }: RiskAssessmentPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const t = translations[language];
  const totalQuestions = t.questions.length;
  const progressPercentage = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    if (currentQuestion === totalQuestions - 1) {
      setIsComplete(true);
      setTimeout(() => setShowResults(true), 1000);
    } else {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    }
  };

  const calculateRiskScore = () => {
    const positiveAnswers = answers.filter(answer => answer).length;
    const score = Math.max(0, 100 - (positiveAnswers / totalQuestions) * 100);
    return Math.round(score);
  };

  const getRiskLevel = (score: number) => {
    if (score < 30) return { level: t.low, color: 'text-green-600', bg: 'bg-green-100', recommendations: t.lowRiskRecommendations };
    if (score < 70) return { level: t.medium, color: 'text-yellow-600', bg: 'bg-yellow-100', recommendations: t.mediumRiskRecommendations };
    return { level: t.high, color: 'text-red-600', bg: 'bg-red-100', recommendations: t.highRiskRecommendations };
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setIsComplete(false);
    setShowResults(false);
  };

  if (showResults) {
    const riskScore = calculateRiskScore();
    const riskLevel = getRiskLevel(riskScore);

    return (
      <div className="min-h-screen bg-background">
        <header className="bg-white border-b px-4 py-4">
          <div className="flex items-center gap-3 max-w-md mx-auto">
            <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-semibold">{t.riskAssessment}</h1>
          </div>
        </header>

        <div className="max-w-md mx-auto p-4 space-y-6">
          {/* Results Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-green-50">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-2xl">{t.wellDone}</CardTitle>
              <CardDescription>{t.assessmentComplete}</CardDescription>
            </CardHeader>
          </Card>

          {/* Risk Score Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-center">{t.riskScore}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className={`w-24 h-24 ${riskLevel.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className={`text-3xl font-bold ${riskLevel.color}`}>{riskScore}</span>
              </div>
              <Badge className={`${riskLevel.bg} ${riskLevel.color} border-0 text-lg px-4 py-2`}>
                {riskLevel.level}
              </Badge>
              <div className="mt-4">
                <Progress value={100 - riskScore} className="h-4" />
              </div>
            </CardContent>
          </Card>

          {/* Recommendations Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                {t.recommendations}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {riskLevel.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-accent rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-green-500 text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              {t.downloadReport}
            </Button>
            
            <Button variant="outline" className="w-full h-12">
              <Share className="w-4 h-4 mr-2" />
              {t.shareResults}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={resetAssessment}
              className="w-full h-12"
            >
              {t.startNewAssessment}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">{t.wellDone}</h2>
          <p className="text-muted-foreground">Calculating your results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">{t.farmHealthCheck}</h1>
            <p className="text-sm text-muted-foreground">
              {t.question} {currentQuestion + 1} {t.of} {totalQuestions}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4">
        {/* Progress Bar */}
        <div className="mb-6">
          <Progress value={progressPercentage} className="h-3 mb-2" />
          <p className="text-center text-sm text-muted-foreground">
            {Math.round(progressPercentage)}% {t.complete.toLowerCase()}
          </p>
        </div>

        {/* Question Card */}
        <Card className="border-0 shadow-lg mb-6 bg-gradient-to-br from-white to-blue-50">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-white font-bold text-xl">{currentQuestion + 1}</span>
            </div>
            <h2 className="text-xl font-semibold mb-4 leading-relaxed">
              {t.questions[currentQuestion]}
            </h2>
          </CardContent>
        </Card>

        {/* Answer Buttons */}
        <div className="space-y-4 mb-8">
          <Button
            onClick={() => handleAnswer(true)}
            className="w-full h-16 text-lg bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0 shadow-lg"
          >
            <ThumbsUp className="w-6 h-6 mr-3" />
            {t.yes}
          </Button>
          
          <Button
            onClick={() => handleAnswer(false)}
            className="w-full h-16 text-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg"
          >
            <ThumbsDown className="w-6 h-6 mr-3" />
            {t.no}
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
            className="px-6"
          >
            {t.previous}
          </Button>
          
          <div className="text-center text-sm text-muted-foreground">
            <p>{currentQuestion + 1} / {totalQuestions}</p>
          </div>
        </div>
      </div>
    </div>
  );
}