import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import FarmerDashboard from './components/FarmerDashboard';
import RiskAssessmentPage from './components/RiskAssessmentPage';
import TrainingPage from './components/TrainingPage';
import CompliancePage from './components/CompliancePage';
import AlertsPage from './components/AlertsPage';
import AdminDashboard from './components/AdminDashboard';
import CommunityPage from './components/CommunityPage';
import ProfilePage from './components/ProfilePage';
import SupportPage from './components/SupportPage';
import AboutPage from './components/AboutPage';
import ChatbotIcon from './components/ChatbotIcon';
import ChatInterface from './components/ChatInterface';

type UserRole = 'farmer' | 'vet' | 'authority' | null;
type Language = 'en' | 'es' | 'fr' | 'pt';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsLoggedIn(true);
    if (role === 'farmer') {
      setCurrentPage('farmer-dashboard');
    } else if (role === 'authority') {
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('farmer-dashboard');
    }
  };

  const navigate = (page: string) => {
    setCurrentPage(page);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setCurrentPage('landing');
  };

  if (!isLoggedIn && currentPage !== 'login') {
    return (
      <div className="min-h-screen bg-background">
        {currentPage === 'landing' && (
          <LandingPage onNavigate={navigate} language={language} setLanguage={setLanguage} />
        )}
      </div>
    );
  }

  if (!isLoggedIn && currentPage === 'login') {
    return (
      <div className="min-h-screen bg-background">
        <LoginPage onLogin={handleLogin} onNavigate={navigate} language={language} setLanguage={setLanguage} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {isLoggedIn && (
        <>
          <ChatbotIcon onClick={() => setIsChatOpen(true)} />
          <ChatInterface isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </>
      )}
      <Tabs value={currentPage} onValueChange={setCurrentPage} className="w-full">
        <TabsList className="hidden">
          <TabsTrigger value="farmer-dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="risk-assessment">Assessment</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="admin-dashboard">Admin</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="support">Support</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>

        <TabsContent value="farmer-dashboard" className="mt-0">
          <FarmerDashboard onNavigate={navigate} userRole={userRole} language={language} onLogout={logout} />
        </TabsContent>

        <TabsContent value="risk-assessment" className="mt-0">
          <RiskAssessmentPage onNavigate={navigate} language={language} />
        </TabsContent>

        <TabsContent value="training" className="mt-0">
          <TrainingPage onNavigate={navigate} language={language} />
        </TabsContent>

        <TabsContent value="compliance" className="mt-0">
          <CompliancePage onNavigate={navigate} language={language} />
        </TabsContent>

        <TabsContent value="alerts" className="mt-0">
          <AlertsPage onNavigate={navigate} language={language} />
        </TabsContent>

        <TabsContent value="admin-dashboard" className="mt-0">
          <AdminDashboard onNavigate={navigate} language={language} onLogout={logout} />
        </TabsContent>

        <TabsContent value="community" className="mt-0">
          <CommunityPage onNavigate={navigate} language={language} />
        </TabsContent>

        <TabsContent value="profile" className="mt-0">
          <ProfilePage onNavigate={navigate} language={language} onLogout={logout} />
        </TabsContent>

        <TabsContent value="support" className="mt-0">
          <SupportPage onNavigate={navigate} language={language} />
        </TabsContent>

        <TabsContent value="about" className="mt-0">
          <AboutPage onNavigate={navigate} language={language} />
        </TabsContent>
      </Tabs>
    </div>
  );
}