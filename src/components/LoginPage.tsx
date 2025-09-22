import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import LanguageSelector from './LanguageSelector';
import { 
  Shield, 
  ArrowLeft, 
  Users, 
  Stethoscope, 
  Building,
  Eye,
  EyeOff
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';
type UserRole = 'farmer' | 'vet' | 'authority' | null;

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
  onNavigate: (page: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const translations = {
  en: {
    welcomeBack: "Welcome Back",
    signInToAccount: "Sign in to your account to continue",
    email: "Email Address",
    password: "Password",
    signIn: "Sign In",
    createAccount: "Create Account",
    forgotPassword: "Forgot Password?",
    farmer: "Farmer",
    veterinarian: "Veterinarian",
    authority: "Authority",
    switchRole: "Switch Role",
    farmerDesc: "Access farm management tools",
    vetDesc: "Professional veterinary dashboard",
    authorityDesc: "Administrative oversight tools"
  },
  es: {
    welcomeBack: "Bienvenido de Nuevo",
    signInToAccount: "Inicia sesión en tu cuenta para continuar",
    email: "Dirección de Correo",
    password: "Contraseña",
    signIn: "Iniciar Sesión",
    createAccount: "Crear Cuenta",
    forgotPassword: "¿Olvidaste tu Contraseña?",
    farmer: "Agricultor",
    veterinarian: "Veterinario",
    authority: "Autoridad",
    switchRole: "Cambiar Rol",
    farmerDesc: "Acceder a herramientas de gestión agrícola",
    vetDesc: "Panel veterinario profesional",
    authorityDesc: "Herramientas de supervisión administrativa"
  },
  fr: {
    welcomeBack: "Bon Retour",
    signInToAccount: "Connectez-vous à votre compte pour continuer",
    email: "Adresse Email",
    password: "Mot de Passe",
    signIn: "Se Connecter",
    createAccount: "Créer un Compte",
    forgotPassword: "Mot de Passe Oublié?",
    farmer: "Agriculteur",
    veterinarian: "Vétérinaire",
    authority: "Autorité",
    switchRole: "Changer de Rôle",
    farmerDesc: "Accéder aux outils de gestion agricole",
    vetDesc: "Tableau de bord vétérinaire professionnel",
    authorityDesc: "Outils de supervision administrative"
  },
  pt: {
    welcomeBack: "Bem-vindo de Volta",
    signInToAccount: "Entre na sua conta para continuar",
    email: "Endereço de Email",
    password: "Senha",
    signIn: "Entrar",
    createAccount: "Criar Conta",
    forgotPassword: "Esqueceu a Senha?",
    farmer: "Agricultor",
    veterinarian: "Veterinário",
    authority: "Autoridade",
    switchRole: "Trocar Função",
    farmerDesc: "Acessar ferramentas de gestão agrícola",
    vetDesc: "Painel veterinário profissional",
    authorityDesc: "Ferramentas de supervisão administrativa"
  }
};

export default function LoginPage({ onLogin, onNavigate, language, setLanguage }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(
    (localStorage.getItem('selectedRole') as UserRole) || 'farmer'
  );
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [aadhar, setAadhar] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const t = translations[language];

  const roleConfig = {
    farmer: {
      icon: Users,
      color: 'from-primary to-green-600',
      bgColor: 'bg-green-50',
      description: t.farmerDesc
    },
    vet: {
      icon: Stethoscope,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      description: t.vetDesc
    },
    authority: {
      icon: Building,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      description: t.authorityDesc
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - in real app would validate credentials
    onLogin(selectedRole);
  };

  const handleSendOtp = () => {
    // TODO: Integrate with backend to send OTP to Aadhar-linked mobile
    setOtpSent(true);
    alert('OTP sent to your Aadhar-linked mobile number.');
  };

  const handleVerifyOtp = () => {
    // TODO: Verify OTP with backend
    if (otp === '123456') { // Replace with actual verification
      onLogin();
    } else {
      alert('Invalid OTP');
    }
  };

  const currentRole = roleConfig[selectedRole!];
  const RoleIcon = currentRole?.icon;

  return (
    <div className={`min-h-screen ${currentRole?.bgColor} relative overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1683628004104-c602faec58ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbGl2ZXN0b2NrJTIwcGlncyUyMHBvdWx0cnl8ZW58MXx8fHwxNzU3Njc3ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Farm background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Header */}
      <header className="relative flex justify-between items-center p-4 bg-white/80 backdrop-blur-sm">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </Button>
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </header>

      <div className="relative max-w-md mx-auto px-4 py-8">
        {/* Role Selection */}
        <Card className="mb-6 border-0 shadow-lg bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <div className={`w-16 h-16 bg-gradient-to-r ${currentRole?.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
              {RoleIcon && <RoleIcon className="w-8 h-8 text-white" />}
            </div>
            <CardTitle className="text-xl">
              {selectedRole === 'farmer' && t.farmer}
              {selectedRole === 'vet' && t.veterinarian}
              {selectedRole === 'authority' && t.authority}
            </CardTitle>
            <CardDescription>{currentRole?.description}</CardDescription>
          </CardHeader>
          
          {/* Role Switch Buttons */}
          <CardContent>
            <div className="flex gap-2 mb-4">
              {(['farmer', 'vet', 'authority'] as const).map((role) => {
                const config = roleConfig[role];
                const Icon = config.icon;
                return (
                  <Button
                    key={role}
                    variant={selectedRole === role ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRole(role)}
                    className="flex-1 h-12 flex flex-col items-center gap-1"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs">
                      {role === 'farmer' && t.farmer}
                      {role === 'vet' && t.veterinarian}
                      {role === 'authority' && t.authority}
                    </span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Login Form */}
        <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{t.welcomeBack}</CardTitle>
            <CardDescription>{t.signInToAccount}</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">{t.email}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="farmer@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-12 text-base"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t.password}</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="h-12 text-base pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className={`w-full h-12 bg-gradient-to-r ${currentRole?.color} text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200`}
              >
                {t.signIn}
              </Button>

              <div className="flex flex-col gap-2 pt-4">
                <Button type="button" variant="outline" className="w-full h-12">
                  {t.createAccount}
                </Button>
                
                <Button type="button" variant="ghost" className="text-sm">
                  {t.forgotPassword}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Demo Credentials */}
        <Card className="mt-4 bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <div className="text-xs text-amber-800">
              <p className="font-medium mb-2">🚀 Demo Credentials:</p>
              <p>Email: demo@farmguard.app</p>
              <p>Password: demo123</p>
            </div>
          </CardContent>
        </Card>

        {/* Aadhar Login Section */}
        <div className="mt-8">
          <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Login with Aadhar</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter Aadhar Number"
                  value={aadhar}
                  onChange={e => setAadhar(e.target.value)}
                  maxLength={12}
                  className="border p-2 w-full mb-4"
                />
                <Button
                  onClick={handleSendOtp}
                  disabled={aadhar.length !== 12}
                  className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-4"
                >
                  Send OTP
                </Button>
                {otpSent && (
                  <>
                    <input
                      type="text"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={e => setOtp(e.target.value)}
                      maxLength={6}
                      className="border p-2 w-full mb-4"
                    />
                    <Button
                      onClick={handleVerifyOtp}
                      className="bg-green-600 text-white px-4 py-2 rounded w-full"
                    >
                      Verify & Login
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}