import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import LanguageSelector from './LanguageSelector';
import BottomNavigation from './BottomNavigation';
import { 
  ArrowLeft, 
  User, 
  Settings, 
  Bell, 
  Shield, 
  Download, 
  Edit,
  Camera,
  MapPin,
  Calendar,
  Phone,
  Mail,
  Award,
  TrendingUp,
  LogOut,
  Lock
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
  language: Language;
  onLogout: () => void;
}

const translations = {
  en: {
    profile: "Profile & Settings",
    myProfile: "My Profile",
    settings: "Settings",
    security: "Security",
    data: "Data",
    editProfile: "Edit Profile",
    farmDetails: "Farm Details",
    personalInfo: "Personal Information",
    contactInfo: "Contact Information",
    preferences: "Preferences",
    notifications: "Notifications",
    language: "Language",
    privacy: "Privacy",
    dataExport: "Data Export",
    accountSecurity: "Account Security",
    loginHistory: "Login History",
    changePassword: "Change Password",
    twoFactor: "Two-Factor Authentication",
    deleteAccount: "Delete Account",
    logout: "Logout",
    achievements: "Achievements",
    statistics: "Statistics",
    farmName: "Farm Name",
    location: "Location",
    farmSize: "Farm Size",
    animalTypes: "Animal Types",
    fullName: "Full Name",
    email: "Email",
    phone: "Phone Number",
    joinDate: "Member Since",
    pushNotifications: "Push Notifications",
    emailNotifications: "Email Notifications",
    smsNotifications: "SMS Notifications",
    dataPrivacy: "Data Privacy",
    shareData: "Share Anonymous Data",
    exportData: "Export My Data",
    downloadData: "Download All Data",
    coursesCompleted: "Courses Completed",
    assessmentsTaken: "Assessments Taken",
    complianceRate: "Compliance Rate",
    lastLogin: "Last Login",
    deviceType: "Device Type",
    ipAddress: "IP Address"
  },
  es: {
    profile: "Perfil y Configuración",
    myProfile: "Mi Perfil",
    settings: "Configuración",
    security: "Seguridad",
    data: "Datos",
    editProfile: "Editar Perfil",
    farmDetails: "Detalles de la Granja",
    personalInfo: "Información Personal",
    contactInfo: "Información de Contacto",
    preferences: "Preferencias",
    notifications: "Notificaciones",
    language: "Idioma",
    privacy: "Privacidad",
    dataExport: "Exportar Datos",
    accountSecurity: "Seguridad de la Cuenta",
    loginHistory: "Historial de Inicio de Sesión",
    changePassword: "Cambiar Contraseña",
    twoFactor: "Autenticación de Dos Factores",
    deleteAccount: "Eliminar Cuenta",
    logout: "Cerrar Sesión",
    achievements: "Logros",
    statistics: "Estadísticas",
    farmName: "Nombre de la Granja",
    location: "Ubicación",
    farmSize: "Tamaño de la Granja",
    animalTypes: "Tipos de Animales",
    fullName: "Nombre Completo",
    email: "Correo Electrónico",
    phone: "Número de Teléfono",
    joinDate: "Miembro Desde",
    pushNotifications: "Notificaciones Push",
    emailNotifications: "Notificaciones por Email",
    smsNotifications: "Notificaciones SMS",
    dataPrivacy: "Privacidad de Datos",
    shareData: "Compartir Datos Anónimos",
    exportData: "Exportar Mis Datos",
    downloadData: "Descargar Todos los Datos",
    coursesCompleted: "Cursos Completados",
    assessmentsTaken: "Evaluaciones Realizadas",
    complianceRate: "Tasa de Cumplimiento",
    lastLogin: "Último Inicio",
    deviceType: "Tipo de Dispositivo",
    ipAddress: "Dirección IP"
  },
  fr: {
    profile: "Profil et Paramètres",
    myProfile: "Mon Profil",
    settings: "Paramètres",
    security: "Sécurité",
    data: "Données",
    editProfile: "Modifier le Profil",
    farmDetails: "Détails de la Ferme",
    personalInfo: "Informations Personnelles",
    contactInfo: "Informations de Contact",
    preferences: "Préférences",
    notifications: "Notifications",
    language: "Langue",
    privacy: "Confidentialité",
    dataExport: "Export de Données",
    accountSecurity: "Sécurité du Compte",
    loginHistory: "Historique de Connexion",
    changePassword: "Changer le Mot de Passe",
    twoFactor: "Authentification à Deux Facteurs",
    deleteAccount: "Supprimer le Compte",
    logout: "Déconnexion",
    achievements: "Réalisations",
    statistics: "Statistiques",
    farmName: "Nom de la Ferme",
    location: "Emplacement",
    farmSize: "Taille de la Ferme",
    animalTypes: "Types d'Animaux",
    fullName: "Nom Complet",
    email: "Email",
    phone: "Numéro de Téléphone",
    joinDate: "Membre Depuis",
    pushNotifications: "Notifications Push",
    emailNotifications: "Notifications Email",
    smsNotifications: "Notifications SMS",
    dataPrivacy: "Confidentialité des Données",
    shareData: "Partager Données Anonymes",
    exportData: "Exporter Mes Données",
    downloadData: "Télécharger Toutes les Données",
    coursesCompleted: "Cours Terminés",
    assessmentsTaken: "Évaluations Prises",
    complianceRate: "Taux de Conformité",
    lastLogin: "Dernière Connexion",
    deviceType: "Type d'Appareil",
    ipAddress: "Adresse IP"
  },
  pt: {
    profile: "Perfil e Configurações",
    myProfile: "Meu Perfil",
    settings: "Configurações",
    security: "Segurança",
    data: "Dados",
    editProfile: "Editar Perfil",
    farmDetails: "Detalhes da Fazenda",
    personalInfo: "Informações Pessoais",
    contactInfo: "Informações de Contato",
    preferences: "Preferências",
    notifications: "Notificações",
    language: "Idioma",
    privacy: "Privacidade",
    dataExport: "Exportar Dados",
    accountSecurity: "Segurança da Conta",
    loginHistory: "Histórico de Login",
    changePassword: "Alterar Senha",
    twoFactor: "Autenticação de Dois Fatores",
    deleteAccount: "Excluir Conta",
    logout: "Sair",
    achievements: "Conquistas",
    statistics: "Estatísticas",
    farmName: "Nome da Fazenda",
    location: "Localização",
    farmSize: "Tamanho da Fazenda",
    animalTypes: "Tipos de Animais",
    fullName: "Nome Completo",
    email: "Email",
    phone: "Número de Telefone",
    joinDate: "Membro Desde",
    pushNotifications: "Notificações Push",
    emailNotifications: "Notificações por Email",
    smsNotifications: "Notificações SMS",
    dataPrivacy: "Privacidade de Dados",
    shareData: "Compartilhar Dados Anônimos",
    exportData: "Exportar Meus Dados",
    downloadData: "Baixar Todos os Dados",
    coursesCompleted: "Cursos Concluídos",
    assessmentsTaken: "Avaliações Realizadas",
    complianceRate: "Taxa de Conformidade",
    lastLogin: "Último Login",
    deviceType: "Tipo de Dispositivo",
    ipAddress: "Endereço IP"
  }
};

export default function ProfilePage({ onNavigate, language, onLogout }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false
  });
  const [privacy, setPrivacy] = useState({
    shareData: true,
    publicProfile: false
  });

  const t = translations[language];

  const userStats = {
    coursesCompleted: 12,
    assessmentsTaken: 8,
    complianceRate: 94,
    memberSince: 'March 2024'
  };

  const achievements = [
    { name: 'Early Adopter', icon: '🌟', earned: true },
    { name: 'Compliant Farmer', icon: '✅', earned: true },
    { name: 'Health Champion', icon: '🏆', earned: true },
    { name: 'Community Helper', icon: '🤝', earned: false },
    { name: 'Expert Learner', icon: '🎓', earned: false },
    { name: 'Perfect Score', icon: '💯', earned: false }
  ];

  const loginHistory = [
    { date: 'Today, 2:30 PM', device: 'Mobile App', location: 'São Paulo, Brazil', ip: '192.168.1.1' },
    { date: 'Yesterday, 8:15 AM', device: 'Mobile App', location: 'São Paulo, Brazil', ip: '192.168.1.1' },
    { date: '2 days ago, 6:45 PM', device: 'Web Browser', location: 'São Paulo, Brazil', ip: '192.168.1.2' }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-semibold">{t.profile}</h1>
          <div className="ml-auto">
            <Button variant="ghost" size="sm">
              <Edit className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Profile Header */}
        <div className="p-4 bg-gradient-to-br from-primary/10 to-green-100">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="relative mb-4">
                <Avatar className="w-20 h-20 mx-auto">
                  <AvatarFallback className="bg-primary text-white text-xl">
                    JS
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="sm" 
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full p-0 bg-white border-2 border-white shadow-md"
                  variant="outline"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <h2 className="text-xl font-semibold mb-1">João Silva</h2>
              <p className="text-sm text-muted-foreground mb-2">Pig & Poultry Farmer</p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">São Paulo, Brazil</span>
              </div>
              <div className="flex justify-center gap-2">
                <Badge className="bg-green-100 text-green-700 border-0">Verified Farmer</Badge>
                <Badge className="bg-blue-100 text-blue-700 border-0">Expert Level</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="profile" className="text-xs">
              <User className="w-4 h-4 mr-1" />
              {t.myProfile}
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-xs">
              <Settings className="w-4 h-4 mr-1" />
              {t.settings}
            </TabsTrigger>
            <TabsTrigger value="security" className="text-xs">
              <Shield className="w-4 h-4 mr-1" />
              {t.security}
            </TabsTrigger>
            <TabsTrigger value="data" className="text-xs">
              <Download className="w-4 h-4 mr-1" />
              {t.data}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4">
            {/* Statistics */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  {t.statistics}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{userStats.coursesCompleted}</div>
                    <div className="text-xs text-muted-foreground">{t.coursesCompleted}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-500">{userStats.assessmentsTaken}</div>
                    <div className="text-xs text-muted-foreground">{t.assessmentsTaken}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">{userStats.complianceRate}%</div>
                    <div className="text-xs text-muted-foreground">{t.complianceRate}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-blue-500">{userStats.memberSince}</div>
                    <div className="text-xs text-muted-foreground">{t.joinDate}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-orange-500" />
                  {t.achievements}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className={`text-center p-3 rounded-lg ${achievement.earned ? 'bg-gradient-to-br from-yellow-100 to-orange-100' : 'bg-gray-100'}`}>
                      <div className={`text-2xl mb-2 ${achievement.earned ? 'grayscale-0' : 'grayscale'}`}>
                        {achievement.icon}
                      </div>
                      <p className={`text-xs ${achievement.earned ? 'text-orange-700 font-medium' : 'text-gray-500'}`}>
                        {achievement.name}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>{t.personalInfo}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">{t.fullName}</Label>
                  <Input id="fullName" value="João Silva" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t.email}</Label>
                  <Input id="email" type="email" value="joao.silva@email.com" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t.phone}</Label>
                  <Input id="phone" value="+55 11 99999-9999" readOnly />
                </div>
              </CardContent>
            </Card>

            {/* Farm Details */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>{t.farmDetails}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="farmName">{t.farmName}</Label>
                  <Input id="farmName" value="Silva Family Farm" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">{t.location}</Label>
                  <Input id="location" value="São Paulo, Brazil" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="farmSize">{t.farmSize}</Label>
                  <Input id="farmSize" value="50 hectares" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="animalTypes">{t.animalTypes}</Label>
                  <Input id="animalTypes" value="Pigs, Chickens" readOnly />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            {/* Notification Settings */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-orange-500" />
                  {t.notifications}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{t.pushNotifications}</p>
                    <p className="text-sm text-muted-foreground">Receive alerts on your device</p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) => 
                      setNotifications({...notifications, push: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{t.emailNotifications}</p>
                    <p className="text-sm text-muted-foreground">Send updates to your email</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => 
                      setNotifications({...notifications, email: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{t.smsNotifications}</p>
                    <p className="text-sm text-muted-foreground">Receive SMS for urgent alerts</p>
                  </div>
                  <Switch
                    checked={notifications.sms}
                    onCheckedChange={(checked) => 
                      setNotifications({...notifications, sms: checked})
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Language Settings */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>{t.language}</CardTitle>
              </CardHeader>
              <CardContent>
                <LanguageSelector 
                  language={language} 
                  setLanguage={() => {}} 
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>{t.privacy}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{t.shareData}</p>
                    <p className="text-sm text-muted-foreground">Help improve the platform</p>
                  </div>
                  <Switch
                    checked={privacy.shareData}
                    onCheckedChange={(checked) => 
                      setPrivacy({...privacy, shareData: checked})
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            {/* Account Security */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-red-500" />
                  {t.accountSecurity}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Lock className="w-4 h-4 mr-2" />
                  {t.changePassword}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  {t.twoFactor}
                </Button>
              </CardContent>
            </Card>

            {/* Login History */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>{t.loginHistory}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {loginHistory.map((login, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{login.date}</p>
                        <div className="text-xs text-muted-foreground">
                          <p>{login.device} • {login.location}</p>
                          <p>{login.ip}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-4">
            {/* Data Export */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Download className="w-5 h-5 text-blue-500" />
                  {t.dataExport}
                </CardTitle>
                <CardDescription>
                  Download a copy of all your data from the platform
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  {t.downloadData}
                </Button>
              </CardContent>
            </Card>

            {/* Account Management */}
            <Card className="border-0 shadow-md border-red-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-red-600">Danger Zone</CardTitle>
                <CardDescription>
                  These actions cannot be undone
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-2" />
                  {t.deleteAccount}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Logout Button */}
        <div className="p-4">
          <Button 
            onClick={onLogout}
            variant="outline" 
            className="w-full justify-center"
          >
            <LogOut className="w-4 h-4 mr-2" />
            {t.logout}
          </Button>
        </div>
      </div>

      <BottomNavigation 
        currentPage="profile" 
        onNavigate={onNavigate} 
        userRole="farmer" 
      />
    </div>
  );
}