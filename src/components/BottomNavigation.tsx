import React from 'react';
import { Home, BarChart3, GraduationCap, CheckSquare, Bell, Users, User, HelpCircle } from 'lucide-react';

interface BottomNavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userRole: 'farmer' | 'vet' | 'authority' | null;
}

export default function BottomNavigation({ currentPage, onNavigate, userRole }: BottomNavigationProps) {
  const navItems = userRole === 'authority' ? [
    { id: 'admin-dashboard', icon: Home, label: 'Dashboard' },
    { id: 'alerts', icon: Bell, label: 'Alerts' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'profile', icon: User, label: 'Profile' },
  ] : [
    { id: 'farmer-dashboard', icon: Home, label: 'Home' },
    { id: 'risk-assessment', icon: BarChart3, label: 'Assessment' },
    { id: 'training', icon: GraduationCap, label: 'Training' },
    { id: 'compliance', icon: CheckSquare, label: 'Tasks' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg">
      <div className="flex justify-around items-center py-2 px-4 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 min-w-0 flex-1 ${
                isActive 
                  ? 'bg-primary text-primary-foreground shadow-md' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-white' : ''}`} />
              <span className={`text-xs truncate ${isActive ? 'text-white font-medium' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}