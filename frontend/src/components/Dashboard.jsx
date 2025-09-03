import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Calendar, Target, TrendingUp, Apple, Clock, CheckCircle } from 'lucide-react';
import CycleDashboard from './CycleDashboard';

const Dashboard = ({ onNavigate }) => {
  // Dados mockados para demonstração
  const currentCycle = {
    day: 15,
    totalDays: 45,
    progress: 33
  };

  const todayMeals = [
    {
      id: 1,
      type: 'Café da Manhã',
      name: 'Aveia com Frutas Vermelhas',
      calories: 350,
      completed: true,
      icon: '🥣'
    },
    {
      id: 2,
      type: 'Almoço',
      name: 'Frango Grelhado com Salada',
      calories: 420,
      completed: false,
      icon: '🥗'
    },
    {
      id: 3,
      type: 'Jantar',
      name: 'Salmão com Vegetais',
      calories: 480,
      completed: false,
      icon: '🐟'
    }
  ];

  const stats = {
    weight: 75.2,
    targetWeight: 73.0,
    caloriesConsumed: 350,
    caloriesTarget: 1250
  };

  const handleStartNewCycle = () => {
    onNavigate('anamnese');
  };

  return (
    <div className="min-h-screen bg-background p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Olá, João!</h1>
          <p className="text-muted-foreground">Vamos continuar sua jornada nutricional</p>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium">Dia {currentCycle.day}/45</span>
        </div>
      </div>

      {/* Gerenciamento de Ciclos */}
      <CycleDashboard 
        userId={1} // Para demo, usando ID fixo
        onStartNewCycle={handleStartNewCycle}
      />

      {/* Today's Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">Peso Atual</p>
                <p className="text-lg font-bold">{stats.weight} kg</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Meta</p>
                <p className="text-lg font-bold">{stats.targetWeight} kg</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calories Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Apple className="h-5 w-5 text-accent" />
            <span>Calorias de Hoje</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Consumidas: {stats.caloriesConsumed} kcal</span>
              <span className="text-sm">Meta: {stats.caloriesTarget} kcal</span>
            </div>
            <Progress 
              value={(stats.caloriesConsumed / stats.caloriesTarget) * 100} 
              className="h-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Today's Meals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>Refeições de Hoje</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {todayMeals.map((meal) => (
            <div 
              key={meal.id}
              className={`flex items-center justify-between p-3 rounded-lg border ${
                meal.completed ? 'bg-primary/5 border-primary/20' : 'bg-muted/30'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{meal.icon}</span>
                <div>
                  <p className="font-medium">{meal.type}</p>
                  <p className="text-sm text-muted-foreground">{meal.name}</p>
                  <p className="text-xs text-muted-foreground">{meal.calories} kcal</p>
                </div>
              </div>
              {meal.completed ? (
                <CheckCircle className="h-5 w-5 text-primary" />
              ) : (
                <Button size="sm" variant="outline">
                  Marcar
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          className="h-12" 
          variant="default"
          onClick={() => onNavigate('meal-plan')}
        >
          Ver Plano Completo
        </Button>
        <Button 
          className="h-12" 
          variant="outline"
          onClick={() => onNavigate('progress')}
        >
          Registrar Progresso
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;

