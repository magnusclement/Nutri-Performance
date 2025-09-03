import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  FileText, 
  Utensils, 
  TrendingUp, 
  User,
  Calendar,
  Settings
} from 'lucide-react';

const Navigation = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'anamnese', label: 'Anamnese', icon: FileText },
    { id: 'meal-plan', label: 'Plano', icon: Utensils },
    { id: 'progress', label: 'Progresso', icon: TrendingUp },
    { id: 'profile', label: 'Perfil', icon: User }
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center space-y-1 h-auto py-2 px-3 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-card border-r border-border">
        <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 px-4 mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Utensils className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">NutriCoach</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "secondary" : "ghost"}
                  onClick={() => onViewChange(item.id)}
                  className="w-full justify-start space-x-3"
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="flex-shrink-0 px-2 space-y-1">
            <Button
              variant="ghost"
              onClick={() => onViewChange('calendar')}
              className="w-full justify-start space-x-3"
            >
              <Calendar className="h-5 w-5" />
              <span>Calendário</span>
            </Button>
            <Button
              variant="ghost"
              onClick={() => onViewChange('settings')}
              className="w-full justify-start space-x-3"
            >
              <Settings className="h-5 w-5" />
              <span>Configurações</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;

