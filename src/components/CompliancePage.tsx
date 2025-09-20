import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Calendar } from './ui/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import BottomNavigation from './BottomNavigation';
import { 
  ArrowLeft, 
  CheckSquare, 
  Calendar as CalendarIcon, 
  Download, 
  Share, 
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  FileText,
  Award,
  Target
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface CompliancePageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    compliance: "Compliance & Records",
    dailyTasks: "Daily Tasks",
    weeklyTasks: "Weekly Tasks",
    calendar: "Calendar",
    progress: "Progress",
    exportReport: "Export Report",
    shareReport: "Share Report",
    overallProgress: "Overall Progress",
    tasksCompleted: "Tasks Completed",
    streakDays: "Day Streak",
    completionRate: "Completion Rate",
    upcomingTasks: "Upcoming Tasks",
    overdueTasks: "Overdue Tasks",
    todaysTasks: "Today's Tasks",
    markComplete: "Mark Complete",
    viewDetails: "View Details",
    taskHistory: "Task History",
    complianceScore: "Compliance Score"
  },
  es: {
    compliance: "Cumplimiento y Registros",
    dailyTasks: "Tareas Diarias",
    weeklyTasks: "Tareas Semanales",
    calendar: "Calendario",
    progress: "Progreso",
    exportReport: "Exportar Reporte",
    shareReport: "Compartir Reporte",
    overallProgress: "Progreso General",
    tasksCompleted: "Tareas Completadas",
    streakDays: "Días Consecutivos",
    completionRate: "Tasa de Finalización",
    upcomingTasks: "Próximas Tareas",
    overdueTasks: "Tareas Atrasadas",
    todaysTasks: "Tareas de Hoy",
    markComplete: "Marcar Completo",
    viewDetails: "Ver Detalles",
    taskHistory: "Historial de Tareas",
    complianceScore: "Puntuación de Cumplimiento"
  },
  fr: {
    compliance: "Conformité et Registres",
    dailyTasks: "Tâches Quotidiennes",
    weeklyTasks: "Tâches Hebdomadaires",
    calendar: "Calendrier",
    progress: "Progrès",
    exportReport: "Exporter le Rapport",
    shareReport: "Partager le Rapport",
    overallProgress: "Progrès Global",
    tasksCompleted: "Tâches Terminées",
    streakDays: "Jours Consécutifs",
    completionRate: "Taux d'Achèvement",
    upcomingTasks: "Tâches à Venir",
    overdueTasks: "Tâches en Retard",
    todaysTasks: "Tâches d'Aujourd'hui",
    markComplete: "Marquer Terminé",
    viewDetails: "Voir les Détails",
    taskHistory: "Historique des Tâches",
    complianceScore: "Score de Conformité"
  },
  pt: {
    compliance: "Conformidade e Registros",
    dailyTasks: "Tarefas Diárias",
    weeklyTasks: "Tarefas Semanais",
    calendar: "Calendário",
    progress: "Progresso",
    exportReport: "Exportar Relatório",
    shareReport: "Compartilhar Relatório",
    overallProgress: "Progresso Geral",
    tasksCompleted: "Tarefas Concluídas",
    streakDays: "Dias Consecutivos",
    completionRate: "Taxa de Conclusão",
    upcomingTasks: "Próximas Tarefas",
    overdueTasks: "Tarefas Atrasadas",
    todaysTasks: "Tarefas de Hoje",
    markComplete: "Marcar Completo",
    viewDetails: "Ver Detalhes",
    taskHistory: "Histórico de Tarefas",
    complianceScore: "Pontuação de Conformidade"
  }
};

export default function CompliancePage({ onNavigate, language }: CompliancePageProps) {
  const [activeTab, setActiveTab] = useState('tasks');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Feed quality check', completed: true, type: 'daily', priority: 'high', dueTime: '08:00' },
    { id: 2, title: 'Water system inspection', completed: true, type: 'daily', priority: 'medium', dueTime: '09:00' },
    { id: 3, title: 'Animal health observation', completed: false, type: 'daily', priority: 'high', dueTime: '10:00' },
    { id: 4, title: 'Temperature monitoring', completed: false, type: 'daily', priority: 'medium', dueTime: '14:00' },
    { id: 5, title: 'Facility cleaning', completed: false, type: 'daily', priority: 'high', dueTime: '16:00' },
    { id: 6, title: 'Weekly vaccination record update', completed: true, type: 'weekly', priority: 'high', dueTime: 'Monday' },
    { id: 7, title: 'Equipment maintenance check', completed: false, type: 'weekly', priority: 'medium', dueTime: 'Wednesday' },
    { id: 8, title: 'Feed inventory count', completed: false, type: 'weekly', priority: 'low', dueTime: 'Friday' }
  ]);

  const t = translations[language];

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const dailyTasks = tasks.filter(task => task.type === 'daily');
  const weeklyTasks = tasks.filter(task => task.type === 'weekly');
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const completionRate = Math.round((completedTasks / totalTasks) * 100);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const TaskItem = ({ task }: { task: any }) => (
    <Card className={`border-l-4 ${task.priority === 'high' ? 'border-l-red-500' : task.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'} ${task.completed ? 'bg-green-50' : 'bg-white'} shadow-sm hover:shadow-md transition-shadow`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => toggleTask(task.id)}
            className="mt-1"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                {task.title}
              </h3>
              <Badge className={`${getPriorityColor(task.priority)} text-xs`}>
                {task.priority}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{task.dueTime}</span>
              {task.completed && <CheckCircle className="w-4 h-4 text-green-600" />}
            </div>
          </div>
        </div>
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
          <h1 className="text-xl font-semibold">{t.compliance}</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Progress Overview */}
        <div className="p-4 bg-gradient-to-br from-green-50 to-blue-50">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                {t.overallProgress}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold text-primary">{completionRate}%</span>
                  <Badge className="bg-green-100 text-green-700 border-0">
                    {completedTasks}/{totalTasks} {t.tasksCompleted}
                  </Badge>
                </div>
                <Progress value={completionRate} className="h-3" />
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-orange-500">7</div>
                  <div className="text-xs text-muted-foreground">{t.streakDays}</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-500">{completionRate}%</div>
                  <div className="text-xs text-muted-foreground">{t.completionRate}</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-blue-500">95</div>
                  <div className="text-xs text-muted-foreground">{t.complianceScore}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="tasks" className="text-xs">
              <CheckSquare className="w-4 h-4 mr-1" />
              Tasks
            </TabsTrigger>
            <TabsTrigger value="calendar" className="text-xs">
              <CalendarIcon className="w-4 h-4 mr-1" />
              {t.calendar}
            </TabsTrigger>
            <TabsTrigger value="progress" className="text-xs">
              <TrendingUp className="w-4 h-4 mr-1" />
              {t.progress}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-md bg-gradient-to-br from-orange-50 to-red-50">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-lg font-bold text-orange-600">3</div>
                  <div className="text-xs text-muted-foreground">{t.upcomingTasks}</div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-md bg-gradient-to-br from-green-50 to-blue-50">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-lg font-bold text-green-600">{completedTasks}</div>
                  <div className="text-xs text-muted-foreground">{t.tasksCompleted}</div>
                </CardContent>
              </Card>
            </div>

            {/* Daily Tasks */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-primary" />
                {t.todaysTasks}
              </h3>
              <div className="space-y-3">
                {dailyTasks.map(task => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            </div>

            {/* Weekly Tasks */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-orange-500" />
                {t.weeklyTasks}
              </h3>
              <div className="space-y-3">
                {weeklyTasks.map(task => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="calendar" className="space-y-4">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-4">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border-0"
                />
              </CardContent>
            </Card>

            {/* Calendar Tasks for Selected Date */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">
                  Tasks for {selectedDate?.toLocaleDateString()}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dailyTasks.slice(0, 3).map(task => (
                    <div key={task.id} className="flex items-center gap-3 p-3 bg-accent rounded-lg">
                      <Checkbox checked={task.completed} />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{task.title}</p>
                        <p className="text-xs text-muted-foreground">{task.dueTime}</p>
                      </div>
                      <Badge className={`${getPriorityColor(task.priority)} text-xs`}>
                        {task.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-4">
            {/* Weekly Progress Chart */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Weekly Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                    const progress = [100, 100, 85, 92, 78, 100, 65][index];
                    return (
                      <div key={day} className="flex items-center gap-3">
                        <span className="w-8 text-sm font-medium">{day}</span>
                        <div className="flex-1">
                          <Progress value={progress} className="h-2" />
                        </div>
                        <span className="w-12 text-sm text-muted-foreground">{progress}%</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Achievement Badges */}
            <Card className="border-0 shadow-md bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-2">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs">7-Day Streak</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-2">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs">Perfect Week</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mb-2">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs">Top Performer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Export Actions */}
        <div className="p-4 space-y-3">
          <Button variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            {t.exportReport}
          </Button>
          <Button variant="outline" className="w-full">
            <Share className="w-4 h-4 mr-2" />
            {t.shareReport}
          </Button>
        </div>
      </div>

      <BottomNavigation 
        currentPage="compliance" 
        onNavigate={onNavigate} 
        userRole="farmer" 
      />
    </div>
  );
}