import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import BottomNavigation from './BottomNavigation';
import { 
  ArrowLeft, 
  Play, 
  Book, 
  Award, 
  Clock, 
  Users, 
  Download,
  BookOpen,
  Video,
  FileText,
  CheckCircle,
  Star,
  Trophy,
  Target
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface TrainingPageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    training: "Training & Learning",
    pigTraining: "Pig Training",
    poultryTraining: "Poultry Training",
    myProgress: "My Progress",
    coursesCompleted: "Courses Completed",
    totalHours: "Total Hours",
    certificates: "Certificates",
    badges: "Badges",
    beginnerCourse: "Beginner",
    intermediateCourse: "Intermediate",
    advancedCourse: "Advanced",
    startCourse: "Start Course",
    continueCourse: "Continue",
    completed: "Completed",
    minutes: "min",
    hours: "hrs",
    students: "students",
    certificate: "Certificate",
    downloadCertificate: "Download Certificate",
    offlineAvailable: "Available Offline",
    videoLecture: "Video Lecture",
    readingMaterial: "Reading Material",
    quiz: "Quiz",
    practical: "Practical Exercise",
    featuredCourses: "Featured Courses",
    recentlyAdded: "Recently Added",
    mostPopular: "Most Popular",
    yourCertificates: "Your Certificates"
  },
  es: {
    training: "Capacitación y Aprendizaje",
    pigTraining: "Capacitación Porcina",
    poultryTraining: "Capacitación Avícola",
    myProgress: "Mi Progreso",
    coursesCompleted: "Cursos Completados",
    totalHours: "Horas Totales",
    certificates: "Certificados",
    badges: "Insignias",
    beginnerCourse: "Principiante",
    intermediateCourse: "Intermedio",
    advancedCourse: "Avanzado",
    startCourse: "Comenzar Curso",
    continueCourse: "Continuar",
    completed: "Completado",
    minutes: "min",
    hours: "hrs",
    students: "estudiantes",
    certificate: "Certificado",
    downloadCertificate: "Descargar Certificado",
    offlineAvailable: "Disponible Sin Conexión",
    videoLecture: "Conferencia en Video",
    readingMaterial: "Material de Lectura",
    quiz: "Cuestionario",
    practical: "Ejercicio Práctico",
    featuredCourses: "Cursos Destacados",
    recentlyAdded: "Agregados Recientemente",
    mostPopular: "Más Popular",
    yourCertificates: "Tus Certificados"
  },
  fr: {
    training: "Formation et Apprentissage",
    pigTraining: "Formation Porcine",
    poultryTraining: "Formation Avicole",
    myProgress: "Mon Progrès",
    coursesCompleted: "Cours Terminés",
    totalHours: "Heures Totales",
    certificates: "Certificats",
    badges: "Badges",
    beginnerCourse: "Débutant",
    intermediateCourse: "Intermédiaire",
    advancedCourse: "Avancé",
    startCourse: "Commencer le Cours",
    continueCourse: "Continuer",
    completed: "Terminé",
    minutes: "min",
    hours: "hrs",
    students: "étudiants",
    certificate: "Certificat",
    downloadCertificate: "Télécharger le Certificat",
    offlineAvailable: "Disponible Hors Ligne",
    videoLecture: "Conférence Vidéo",
    readingMaterial: "Matériel de Lecture",
    quiz: "Quiz",
    practical: "Exercice Pratique",
    featuredCourses: "Cours en Vedette",
    recentlyAdded: "Récemment Ajoutés",
    mostPopular: "Plus Populaire",
    yourCertificates: "Vos Certificats"
  },
  pt: {
    training: "Treinamento e Aprendizagem",
    pigTraining: "Treinamento Suíno",
    poultryTraining: "Treinamento Avícola",
    myProgress: "Meu Progresso",
    coursesCompleted: "Cursos Concluídos",
    totalHours: "Horas Totais",
    certificates: "Certificados",
    badges: "Medalhas",
    beginnerCourse: "Iniciante",
    intermediateCourse: "Intermediário",
    advancedCourse: "Avançado",
    startCourse: "Iniciar Curso",
    continueCourse: "Continuar",
    completed: "Concluído",
    minutes: "min",
    hours: "hrs",
    students: "estudantes",
    certificate: "Certificado",
    downloadCertificate: "Baixar Certificado",
    offlineAvailable: "Disponível Offline",
    videoLecture: "Palestra em Vídeo",
    readingMaterial: "Material de Leitura",
    quiz: "Quiz",
    practical: "Exercício Prático",
    featuredCourses: "Cursos em Destaque",
    recentlyAdded: "Adicionados Recentemente",
    mostPopular: "Mais Popular",
    yourCertificates: "Seus Certificados"
  }
};

export default function TrainingPage({ onNavigate, language }: TrainingPageProps) {
  const [activeTab, setActiveTab] = useState('pig');
  const t = translations[language];

  const pigCourses = [
    {
      id: 1,
      title: "Pig Breeding Fundamentals",
      level: t.beginnerCourse,
      duration: 45,
      students: 1250,
      progress: 0,
      type: "video",
      completed: false,
      featured: true,
      offline: true,
      description: "Learn the basics of pig breeding and reproduction management"
    },
    {
      id: 2,
      title: "Swine Vaccination Protocols",
      level: t.intermediateCourse,
      duration: 60,
      students: 890,
      progress: 75,
      type: "mixed",
      completed: false,
      featured: false,
      offline: true,
      description: "Comprehensive guide to pig vaccination schedules and techniques"
    },
    {
      id: 3,
      title: "Pig Nutrition Management",
      level: t.advancedCourse,
      duration: 90,
      students: 650,
      progress: 100,
      type: "practical",
      completed: true,
      featured: true,
      offline: false,
      description: "Advanced nutritional strategies for optimal pig growth"
    }
  ];

  const poultryCourses = [
    {
      id: 4,
      title: "Poultry Housing Design",
      level: t.beginnerCourse,
      duration: 35,
      students: 1800,
      progress: 0,
      type: "video",
      completed: false,
      featured: true,
      offline: true,
      description: "Design efficient and healthy housing for your poultry"
    },
    {
      id: 5,
      title: "Chicken Disease Prevention",
      level: t.intermediateCourse,
      duration: 75,
      students: 1200,
      progress: 40,
      type: "mixed",
      completed: false,
      featured: false,
      offline: true,
      description: "Prevent common diseases in chicken and poultry farms"
    },
    {
      id: 6,
      title: "Egg Production Optimization",
      level: t.advancedCourse,
      duration: 120,
      students: 750,
      progress: 100,
      type: "practical",
      completed: true,
      featured: false,
      offline: false,
      description: "Maximize egg production through scientific management"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'mixed': return <BookOpen className="w-4 h-4" />;
      case 'practical': return <Target className="w-4 h-4" />;
      default: return <Book className="w-4 h-4" />;
    }
  };

  const getLevelColor = (level: string) => {
    if (level === t.beginnerCourse) return 'bg-green-100 text-green-700';
    if (level === t.intermediateCourse) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  const CourseCard = ({ course }: { course: any }) => (
    <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between mb-2">
          <Badge className={`${getLevelColor(course.level)} border-0 text-xs`}>
            {course.level}
          </Badge>
          <div className="flex gap-1">
            {course.featured && <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700 border-0">Featured</Badge>}
            {course.offline && <Badge variant="outline" className="text-xs">Offline</Badge>}
          </div>
        </div>
        <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
        <CardDescription className="text-sm">{course.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration} {t.minutes}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.students.toLocaleString()} {t.students}</span>
          </div>
          <div className="flex items-center gap-1">
            {getTypeIcon(course.type)}
          </div>
        </div>

        {course.progress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
          </div>
        )}

        <Button 
          className={`w-full ${course.completed ? 'bg-green-600 hover:bg-green-700' : course.progress > 0 ? 'bg-orange-500 hover:bg-orange-600' : 'bg-primary hover:bg-primary/90'} text-white`}
        >
          {course.completed ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              {t.completed}
            </>
          ) : course.progress > 0 ? (
            <>
              <Play className="w-4 h-4 mr-2" />
              {t.continueCourse}
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              {t.startCourse}
            </>
          )}
        </Button>

        {course.completed && (
          <Button variant="outline" className="w-full mt-2">
            <Download className="w-4 h-4 mr-2" />
            {t.downloadCertificate}
          </Button>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-semibold">{t.training}</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Progress Overview */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-green-50">
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-orange-500" />
                {t.myProgress}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">6</div>
                  <div className="text-xs text-muted-foreground">{t.coursesCompleted}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-500">24</div>
                  <div className="text-xs text-muted-foreground">{t.totalHours}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-500">8</div>
                  <div className="text-xs text-muted-foreground">{t.certificates}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="pig" className="flex items-center gap-2">
              🐷 {t.pigTraining}
            </TabsTrigger>
            <TabsTrigger value="poultry" className="flex items-center gap-2">
              🐔 {t.poultryTraining}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pig" className="space-y-4">
            {/* Featured Banner */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-500 to-red-500 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1597317319427-8fe74703a940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwdHJhaW5pbmclMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NTc2NzgwNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Veterinary training"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{t.featuredCourses}</h3>
                    <p className="text-sm opacity-90">Expert-led training for pig farmers</p>
                  </div>
                  <Star className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            {pigCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </TabsContent>

          <TabsContent value="poultry" className="space-y-4">
            {/* Featured Banner */}
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-500 to-green-500 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1597317319427-8fe74703a940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwdHJhaW5pbmclMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NTc2NzgwNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Poultry training"
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{t.featuredCourses}</h3>
                    <p className="text-sm opacity-90">Professional poultry management courses</p>
                  </div>
                  <Star className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            {poultryCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </TabsContent>
        </Tabs>

        {/* Achievement Badges */}
        <div className="p-4">
          <Card className="border-0 shadow-md bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-500" />
                {t.yourCertificates}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 overflow-x-auto pb-2">
                <div className="flex-shrink-0 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-2">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-xs">Pig Expert</p>
                </div>
                <div className="flex-shrink-0 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-green-500 rounded-full flex items-center justify-center mb-2">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-xs">Top Learner</p>
                </div>
                <div className="flex-shrink-0 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-xs">Certified</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <BottomNavigation 
        currentPage="training" 
        onNavigate={onNavigate} 
        userRole="farmer" 
      />
    </div>
  );
}