import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import BottomNavigation from './BottomNavigation';
import { 
  ArrowLeft, 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  MapPin, 
  Volume2,
  VolumeX,
  Calendar,
  Clock,
  Info,
  Shield,
  TrendingUp,
  Users,
  Share
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface AlertsPageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    alerts: "Alerts & Notifications",
    allAlerts: "All Alerts",
    diseaseAlerts: "Disease Alerts",
    weatherAlerts: "Weather Alerts",
    settings: "Settings",
    highPriority: "High Priority",
    mediumPriority: "Medium Priority",
    lowPriority: "Low Priority",
    resolved: "Resolved",
    active: "Active",
    enableNotifications: "Enable Notifications",
    enableSound: "Enable Sound",
    enableVibration: "Enable Vibration",
    markAsRead: "Mark as Read",
    shareAlert: "Share Alert",
    viewMap: "View on Map",
    hours: "hours ago",
    days: "days ago",
    minutes: "minutes ago",
    newAlert: "New Alert",
    emergency: "Emergency",
    warning: "Warning",
    info: "Information"
  },
  es: {
    alerts: "Alertas y Notificaciones",
    allAlerts: "Todas las Alertas",
    diseaseAlerts: "Alertas de Enfermedades",
    weatherAlerts: "Alertas Meteorológicas",
    settings: "Configuración",
    highPriority: "Prioridad Alta",
    mediumPriority: "Prioridad Media",
    lowPriority: "Prioridad Baja",
    resolved: "Resuelto",
    active: "Activo",
    enableNotifications: "Habilitar Notificaciones",
    enableSound: "Habilitar Sonido",
    enableVibration: "Habilitar Vibración",
    markAsRead: "Marcar como Leído",
    shareAlert: "Compartir Alerta",
    viewMap: "Ver en Mapa",
    hours: "horas atrás",
    days: "días atrás",
    minutes: "minutos atrás",
    newAlert: "Nueva Alerta",
    emergency: "Emergencia",
    warning: "Advertencia",
    info: "Información"
  },
  fr: {
    alerts: "Alertes et Notifications",
    allAlerts: "Toutes les Alertes",
    diseaseAlerts: "Alertes de Maladie",
    weatherAlerts: "Alertes Météo",
    settings: "Paramètres",
    highPriority: "Priorité Élevée",
    mediumPriority: "Priorité Moyenne",
    lowPriority: "Priorité Faible",
    resolved: "Résolu",
    active: "Actif",
    enableNotifications: "Activer les Notifications",
    enableSound: "Activer le Son",
    enableVibration: "Activer la Vibration",
    markAsRead: "Marquer comme Lu",
    shareAlert: "Partager l'Alerte",
    viewMap: "Voir sur la Carte",
    hours: "heures",
    days: "jours",
    minutes: "minutes",
    newAlert: "Nouvelle Alerte",
    emergency: "Urgence",
    warning: "Avertissement",
    info: "Information"
  },
  pt: {
    alerts: "Alertas e Notificações",
    allAlerts: "Todos os Alertas",
    diseaseAlerts: "Alertas de Doenças",
    weatherAlerts: "Alertas Meteorológicos",
    settings: "Configurações",
    highPriority: "Prioridade Alta",
    mediumPriority: "Prioridade Média",
    lowPriority: "Prioridade Baixa",
    resolved: "Resolvido",
    active: "Ativo",
    enableNotifications: "Ativar Notificações",
    enableSound: "Ativar Som",
    enableVibration: "Ativar Vibração",
    markAsRead: "Marcar como Lido",
    shareAlert: "Compartilhar Alerta",
    viewMap: "Ver no Mapa",
    hours: "horas atrás",
    days: "dias atrás",
    minutes: "minutos atrás",
    newAlert: "Novo Alerta",
    emergency: "Emergência",
    warning: "Aviso",
    info: "Informação"
  }
};

export default function AlertsPage({ onNavigate, language }: AlertsPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState({
    enableNotifications: true,
    enableSound: true,
    enableVibration: false
  });

  const t = translations[language];

  const alerts = [
    {
      id: 1,
      type: 'disease',
      priority: 'high',
      title: 'African Swine Fever Alert',
      description: 'New outbreak reported 15km from your location. Implement immediate biosecurity measures.',
      location: 'São Paulo State, Brazil',
      time: '2 hours ago',
      status: 'active',
      distance: '15 km',
      read: false
    },
    {
      id: 2,
      type: 'weather',
      priority: 'medium',
      title: 'Heavy Rain Warning',
      description: 'Severe rainfall expected tomorrow. Secure outdoor equipment and check drainage systems.',
      location: 'Your Area',
      time: '4 hours ago',
      status: 'active',
      distance: '0 km',
      read: false
    },
    {
      id: 3,
      type: 'disease',
      priority: 'low',
      title: 'Vaccination Reminder',
      description: 'Poultry vaccination schedule due next week. Contact your veterinarian to arrange.',
      location: 'Your Farm',
      time: '1 day ago',
      status: 'active',
      distance: '0 km',
      read: true
    },
    {
      id: 4,
      type: 'disease',
      priority: 'high',
      title: 'Avian Influenza Outbreak',
      description: 'H5N1 detected in poultry farms 25km away. Monitor your birds closely.',
      location: 'Neighboring District',
      time: '2 days ago',
      status: 'resolved',
      distance: '25 km',
      read: true
    },
    {
      id: 5,
      type: 'weather',
      priority: 'medium',
      title: 'Temperature Drop Alert',
      description: 'Sudden temperature drop expected tonight. Protect young animals from cold.',
      location: 'Regional',
      time: '3 days ago',
      status: 'resolved',
      distance: '5 km',
      read: true
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200', icon: 'text-red-500' };
      case 'medium': return { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200', icon: 'text-yellow-500' };
      case 'low': return { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200', icon: 'text-green-500' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200', icon: 'text-gray-500' };
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return AlertTriangle;
      case 'medium': return Info;
      case 'low': return CheckCircle;
      default: return Info;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'disease': return Shield;
      case 'weather': return TrendingUp;
      default: return Bell;
    }
  };

  const filterAlerts = (type: string) => {
    switch (type) {
      case 'disease': return alerts.filter(alert => alert.type === 'disease');
      case 'weather': return alerts.filter(alert => alert.type === 'weather');
      default: return alerts;
    }
  };

  const AlertCard = ({ alert }: { alert: any }) => {
    const priorityStyle = getPriorityColor(alert.priority);
    const PriorityIcon = getPriorityIcon(alert.priority);
    const TypeIcon = getTypeIcon(alert.type);

    const handleShare = () => {
      if (navigator.share) {
        navigator.share({
          title: alert.title,
          text: alert.description,
          url: window.location.href
        });
      } else {
        alert('Sharing is not supported on this device.');
      }
    };

    const handleViewMap = () => {
      // Open Google Maps with the location as a search query
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alert.location)}`, '_blank');
    };

    return (
      <Card className={`border-l-4 ${alert.priority === 'high' ? 'border-l-red-500' : alert.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-green-500'} ${!alert.read ? 'bg-blue-50' : 'bg-white'} shadow-sm hover:shadow-md transition-all duration-200`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 ${priorityStyle.bg} rounded-full flex items-center justify-center`}>
                <PriorityIcon className={`w-5 h-5 ${priorityStyle.icon}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm">{alert.title}</h3>
                  {!alert.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{alert.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{alert.time}</span>
                  </div>
                  {alert.distance !== '0 km' && (
                    <span className="text-orange-600 font-medium">{alert.distance}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Badge className={`${priorityStyle.bg} ${priorityStyle.text} border-0 text-xs`}>
                {alert.priority === 'high' ? t.highPriority : alert.priority === 'medium' ? t.mediumPriority : t.lowPriority}
              </Badge>
              <Badge variant={alert.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                {alert.status === 'active' ? t.active : t.resolved}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              onClick={handleViewMap}
            >
              <MapPin className="w-3 h-3 mr-1" />
              {t.viewMap}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              onClick={handleShare}
            >
              <Share className="w-3 h-3 mr-1" />
              {t.shareAlert}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-semibold">{t.alerts}</h1>
          <div className="ml-auto">
            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Alert Summary */}
        <div className="p-4 bg-gradient-to-br from-red-50 to-orange-50">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-red-500">2</div>
                  <div className="text-xs text-muted-foreground">{t.highPriority}</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-yellow-500">2</div>
                  <div className="text-xs text-muted-foreground">{t.mediumPriority}</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-500">1</div>
                  <div className="text-xs text-muted-foreground">{t.lowPriority}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="all" className="text-xs">
              <Bell className="w-4 h-4 mr-1" />
              All
            </TabsTrigger>
            <TabsTrigger value="disease" className="text-xs">
              <Shield className="w-4 h-4 mr-1" />
              Disease
            </TabsTrigger>
            <TabsTrigger value="weather" className="text-xs">
              <TrendingUp className="w-4 h-4 mr-1" />
              Weather
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-xs">
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filterAlerts('all').map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </TabsContent>

          <TabsContent value="disease" className="space-y-4">
            {filterAlerts('disease').map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </TabsContent>

          <TabsContent value="weather" className="space-y-4">
            {filterAlerts('weather').map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Notification Settings</CardTitle>
                <CardDescription>Customize how you receive alerts and notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{t.enableNotifications}</p>
                      <p className="text-sm text-muted-foreground">Receive push notifications</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.enableNotifications}
                    onCheckedChange={(checked) => 
                      setNotifications({...notifications, enableNotifications: checked})
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-orange-500" />
                    <div>
                      <p className="font-medium">{t.enableSound}</p>
                      <p className="text-sm text-muted-foreground">Play sound for alerts</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.enableSound}
                    onCheckedChange={(checked) => 
                      setNotifications({...notifications, enableSound: checked})
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium">{t.enableVibration}</p>
                      <p className="text-sm text-muted-foreground">Vibrate for important alerts</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.enableVibration}
                    onCheckedChange={(checked) => 
                      setNotifications({...notifications, enableVibration: checked})
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Emergency Contacts</CardTitle>
                <CardDescription>Quick access to important contacts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Local Veterinary Emergency
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Disease Control Authority
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Farmer Support Hotline
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation 
        currentPage="alerts" 
        onNavigate={onNavigate} 
        userRole="farmer" 
      />
    </div>
  );
}