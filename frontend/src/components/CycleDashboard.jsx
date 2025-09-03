import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Target, 
  TrendingUp, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  RefreshCw,
  BarChart3
} from 'lucide-react';
import apiService from '../services/api';

const CycleDashboard = ({ userId, onStartNewCycle }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, [userId]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/cycles/dashboard/${userId}`);
      const data = await response.json();
      setDashboardData(data);
    } catch (err) {
      setError('Erro ao carregar dados do ciclo');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStartNewCycle = () => {
    onStartNewCycle();
  };

  const getPhaseColor = (phase) => {
    switch (phase) {
      case 'active': return 'bg-green-500';
      case 'ending_soon': return 'bg-yellow-500';
      case 'expired': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPhaseText = (phase) => {
    switch (phase) {
      case 'active': return 'Ativo';
      case 'ending_soon': return 'Terminando em breve';
      case 'expired': return 'Expirado';
      default: return 'Desconhecido';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <RefreshCw className="h-5 w-5 animate-spin" />
          <span>Carregando dados do ciclo...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-red-600">
            <AlertCircle className="h-8 w-8 mx-auto mb-2" />
            <p>{error}</p>
            <Button onClick={loadDashboardData} className="mt-4">
              Tentar novamente
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { active_cycle, notifications, progress_analysis, renewal_suggestions } = dashboardData;

  return (
    <div className="space-y-6">
      {/* Status do Ciclo Atual */}
      {active_cycle ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Ciclo Atual #{active_cycle.cycle_number}</span>
              <Badge className={getPhaseColor(active_cycle.phase)}>
                {getPhaseText(active_cycle.phase)}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {active_cycle.days_elapsed}
                </div>
                <div className="text-sm text-muted-foreground">Dias decorridos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">
                  {active_cycle.days_remaining}
                </div>
                <div className="text-sm text-muted-foreground">Dias restantes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">
                  {active_cycle.progress_percentage}%
                </div>
                <div className="text-sm text-muted-foreground">Progresso</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progresso do ciclo</span>
                <span>{active_cycle.progress_percentage}%</span>
              </div>
              <Progress value={active_cycle.progress_percentage} className="h-2" />
            </div>

            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Início: {new Date(active_cycle.start_date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Fim: {new Date(active_cycle.end_date).toLocaleDateString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Nenhum ciclo ativo</h3>
            <p className="text-muted-foreground mb-4">
              Comece sua jornada nutricional criando seu primeiro ciclo de 45 dias.
            </p>
            <Button onClick={handleStartNewCycle}>
              Iniciar Primeiro Ciclo
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Notificações */}
      {notifications?.notifications?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>Notificações</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.notifications.map((notification, index) => (
              <div 
                key={index}
                className={`p-3 rounded-lg border ${
                  notification.action_required 
                    ? 'border-yellow-200 bg-yellow-50' 
                    : 'border-blue-200 bg-blue-50'
                }`}
              >
                <div className="flex items-start space-x-2">
                  {notification.action_required ? (
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm">{notification.message}</p>
                    {notification.action_required && (
                      <Button 
                        size="sm" 
                        className="mt-2"
                        onClick={handleStartNewCycle}
                      >
                        Fazer Nova Anamnese
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Análise de Progresso */}
      {progress_analysis && progress_analysis.total_records > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Análise de Progresso</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {progress_analysis.weight_change !== null && (
                <div className="text-center p-3 bg-primary/10 rounded-lg">
                  <div className="text-lg font-semibold">
                    {progress_analysis.weight_change > 0 ? '+' : ''}
                    {progress_analysis.weight_change.toFixed(1)} kg
                  </div>
                  <div className="text-sm text-muted-foreground">Mudança de peso</div>
                </div>
              )}
              
              {progress_analysis.fat_change !== null && (
                <div className="text-center p-3 bg-secondary/10 rounded-lg">
                  <div className="text-lg font-semibold">
                    {progress_analysis.fat_change > 0 ? '+' : ''}
                    {progress_analysis.fat_change.toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Mudança de gordura</div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Recomendações:</h4>
              <ul className="space-y-1">
                {progress_analysis.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start space-x-2">
                    <TrendingUp className="h-4 w-4 mt-0.5 text-green-600" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sugestões de Renovação */}
      {renewal_suggestions && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <RefreshCw className="h-5 w-5" />
              <span>Sugestões para Próximo Ciclo</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {renewal_suggestions.suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 mt-0.5 text-green-600" />
                <span className="text-sm">{suggestion}</span>
              </div>
            ))}
            
            {active_cycle?.phase === 'ending_soon' || active_cycle?.phase === 'expired' ? (
              <Button onClick={handleStartNewCycle} className="w-full mt-4">
                Iniciar Novo Ciclo
              </Button>
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CycleDashboard;

