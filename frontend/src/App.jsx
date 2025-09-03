import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Anamnese from './components/Anamnese';
import MealPlan from './components/MealPlan';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [userProfile, setUserProfile] = useState(null);

  const handleAnamneseComplete = (data) => {
    console.log('Anamnese e plano gerados:', data);
    setUserProfile(data);
    setCurrentView('meal-plan');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'anamnese':
        return <Anamnese onComplete={handleAnamneseComplete} />;
      case 'meal-plan':
        return <MealPlan />;
      case 'progress':
        return (
          <div className="min-h-screen bg-background p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Progresso</h2>
              <p className="text-muted-foreground">Em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="min-h-screen bg-background p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Perfil</h2>
              <p className="text-muted-foreground">Em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className="min-h-screen bg-background p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Calendário</h2>
              <p className="text-muted-foreground">Em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen bg-background p-4 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Configurações</h2>
              <p className="text-muted-foreground">Em desenvolvimento...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      
      {/* Main Content */}
      <div className="md:ml-64 pb-16 md:pb-0">
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default App;
