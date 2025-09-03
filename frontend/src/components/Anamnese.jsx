import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, User, Target, Utensils, Dumbbell, Pill } from 'lucide-react';
import apiService from '../services/api';

const Anamnese = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Dados Pessoais
    nome: '',
    idade: '',
    sexo: '',
    peso: '',
    altura: '',
    percentualGordura: '',
    nivelAtividade: '',
    
    // Objetivos
    objetivo: '',
    metaPeso: '',
    prazo: '',
    
    // Preferências Alimentares
    restricoes: [],
    alergias: '',
    numeroRefeicoes: '',
    orcamento: '',
    
    // Rotina de Treinos
    frequenciaTreino: '',
    tipoTreino: '',
    duracaoSessao: '',
    horarioPreferencial: '',
    
    // Suplementação
    experienciaSuplemento: '',
    suplementosAtuais: '',
    interesseNovos: ''
  });

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    { id: 1, title: 'Dados Pessoais', icon: User },
    { id: 2, title: 'Objetivos', icon: Target },
    { id: 3, title: 'Preferências Alimentares', icon: Utensils },
    { id: 4, title: 'Rotina de Treinos', icon: Dumbbell },
    { id: 5, title: 'Suplementação', icon: Pill }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = async () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finalizar anamnese e enviar para API
      try {
        setLoading(true);
        
        // Adicionar user_id aos dados (usando ID fixo para teste)
        const anamneseData = {
          ...formData,
          user_id: 1
        };
        
        // Criar anamnese
        const anamneseResponse = await apiService.createAnamnese(anamneseData);
        
        // Gerar plano nutricional
        const planResponse = await apiService.generateNutritionPlan(anamneseResponse.id);
        
        onComplete({
          anamnese: anamneseResponse,
          plan: planResponse
        });
        
      } catch (error) {
        console.error('Erro ao processar anamnese:', error);
        alert('Erro ao gerar plano nutricional. Tente novamente.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => handleInputChange('nome', e.target.value)}
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <Label htmlFor="idade">Idade</Label>
                <Input
                  id="idade"
                  type="number"
                  value={formData.idade}
                  onChange={(e) => handleInputChange('idade', e.target.value)}
                  placeholder="Anos"
                />
              </div>
            </div>
            
            <div>
              <Label>Sexo Biológico</Label>
              <RadioGroup
                value={formData.sexo}
                onValueChange={(value) => handleInputChange('sexo', value)}
                className="flex space-x-4 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="masculino" id="masculino" />
                  <Label htmlFor="masculino">Masculino</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="feminino" id="feminino" />
                  <Label htmlFor="feminino">Feminino</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="peso">Peso (kg)</Label>
                <Input
                  id="peso"
                  type="number"
                  value={formData.peso}
                  onChange={(e) => handleInputChange('peso', e.target.value)}
                  placeholder="75.5"
                />
              </div>
              <div>
                <Label htmlFor="altura">Altura (cm)</Label>
                <Input
                  id="altura"
                  type="number"
                  value={formData.altura}
                  onChange={(e) => handleInputChange('altura', e.target.value)}
                  placeholder="175"
                />
              </div>
              <div>
                <Label htmlFor="percentualGordura">% Gordura (opcional)</Label>
                <Input
                  id="percentualGordura"
                  type="number"
                  value={formData.percentualGordura}
                  onChange={(e) => handleInputChange('percentualGordura', e.target.value)}
                  placeholder="15"
                />
              </div>
            </div>

            <div>
              <Label>Nível de Atividade Física</Label>
              <Select
                value={formData.nivelAtividade}
                onValueChange={(value) => handleInputChange('nivelAtividade', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione seu nível" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentario">Sedentário (pouco ou nenhum exercício)</SelectItem>
                  <SelectItem value="leve">Levemente ativo (exercício leve 1-3 dias/semana)</SelectItem>
                  <SelectItem value="moderado">Moderadamente ativo (exercício moderado 3-5 dias/semana)</SelectItem>
                  <SelectItem value="intenso">Muito ativo (exercício intenso 6-7 dias/semana)</SelectItem>
                  <SelectItem value="extremo">Extremamente ativo (exercício muito intenso, trabalho físico)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label>Objetivo Principal</Label>
              <RadioGroup
                value={formData.objetivo}
                onValueChange={(value) => handleInputChange('objetivo', value)}
                className="space-y-2 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hipertrofia" id="hipertrofia" />
                  <Label htmlFor="hipertrofia">Hipertrofia (ganho de massa muscular)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="definicao" id="definicao" />
                  <Label htmlFor="definicao">Definição (perda de gordura)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="performance" id="performance" />
                  <Label htmlFor="performance">Performance esportiva</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="manutencao" id="manutencao" />
                  <Label htmlFor="manutencao">Manutenção do peso atual</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="metaPeso">Meta de Peso (kg)</Label>
                <Input
                  id="metaPeso"
                  type="number"
                  value={formData.metaPeso}
                  onChange={(e) => handleInputChange('metaPeso', e.target.value)}
                  placeholder="73.0"
                />
              </div>
              <div>
                <Label htmlFor="prazo">Prazo Desejado</Label>
                <Select
                  value={formData.prazo}
                  onValueChange={(value) => handleInputChange('prazo', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3meses">3 meses</SelectItem>
                    <SelectItem value="6meses">6 meses</SelectItem>
                    <SelectItem value="1ano">1 ano</SelectItem>
                    <SelectItem value="flexivel">Flexível</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label>Restrições Alimentares (marque todas que se aplicam)</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {[
                  'Vegetariano',
                  'Vegano',
                  'Sem glúten',
                  'Sem lactose',
                  'Low carb',
                  'Cetogênica',
                  'Sem açúcar',
                  'Halal'
                ].map((restricao) => (
                  <div key={restricao} className="flex items-center space-x-2">
                    <Checkbox
                      id={restricao}
                      checked={formData.restricoes.includes(restricao)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          handleInputChange('restricoes', [...formData.restricoes, restricao]);
                        } else {
                          handleInputChange('restricoes', formData.restricoes.filter(r => r !== restricao));
                        }
                      }}
                    />
                    <Label htmlFor={restricao} className="text-sm">{restricao}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="alergias">Alergias Alimentares</Label>
              <Textarea
                id="alergias"
                value={formData.alergias}
                onChange={(e) => handleInputChange('alergias', e.target.value)}
                placeholder="Descreva suas alergias alimentares, se houver"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="numeroRefeicoes">Número de Refeições/Dia</Label>
                <Select
                  value={formData.numeroRefeicoes}
                  onValueChange={(value) => handleInputChange('numeroRefeicoes', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 refeições</SelectItem>
                    <SelectItem value="4">4 refeições</SelectItem>
                    <SelectItem value="5">5 refeições</SelectItem>
                    <SelectItem value="6">6 refeições</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="orcamento">Orçamento Mensal (R$)</Label>
                <Input
                  id="orcamento"
                  type="number"
                  value={formData.orcamento}
                  onChange={(e) => handleInputChange('orcamento', e.target.value)}
                  placeholder="500"
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="frequenciaTreino">Frequência de Treino</Label>
                <Select
                  value={formData.frequenciaTreino}
                  onValueChange={(value) => handleInputChange('frequenciaTreino', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2x">2x por semana</SelectItem>
                    <SelectItem value="3x">3x por semana</SelectItem>
                    <SelectItem value="4x">4x por semana</SelectItem>
                    <SelectItem value="5x">5x por semana</SelectItem>
                    <SelectItem value="6x">6x por semana</SelectItem>
                    <SelectItem value="diario">Diário</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="tipoTreino">Tipo de Treino Principal</Label>
                <Select
                  value={formData.tipoTreino}
                  onValueChange={(value) => handleInputChange('tipoTreino', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="musculacao">Musculação</SelectItem>
                    <SelectItem value="cardio">Cardio</SelectItem>
                    <SelectItem value="funcional">Funcional</SelectItem>
                    <SelectItem value="crossfit">CrossFit</SelectItem>
                    <SelectItem value="corrida">Corrida</SelectItem>
                    <SelectItem value="natacao">Natação</SelectItem>
                    <SelectItem value="ciclismo">Ciclismo</SelectItem>
                    <SelectItem value="misto">Misto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="duracaoSessao">Duração por Sessão</Label>
                <Select
                  value={formData.duracaoSessao}
                  onValueChange={(value) => handleInputChange('duracaoSessao', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30min">30 minutos</SelectItem>
                    <SelectItem value="45min">45 minutos</SelectItem>
                    <SelectItem value="1h">1 hora</SelectItem>
                    <SelectItem value="1h30">1h30</SelectItem>
                    <SelectItem value="2h">2 horas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="horarioPreferencial">Horário Preferencial</Label>
                <Select
                  value={formData.horarioPreferencial}
                  onValueChange={(value) => handleInputChange('horarioPreferencial', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manha">Manhã (6h-12h)</SelectItem>
                    <SelectItem value="tarde">Tarde (12h-18h)</SelectItem>
                    <SelectItem value="noite">Noite (18h-22h)</SelectItem>
                    <SelectItem value="flexivel">Flexível</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <div>
              <Label>Experiência com Suplementos</Label>
              <RadioGroup
                value={formData.experienciaSuplemento}
                onValueChange={(value) => handleInputChange('experienciaSuplemento', value)}
                className="space-y-2 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="nenhuma" id="nenhuma" />
                  <Label htmlFor="nenhuma">Nenhuma experiência</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="basica" id="basica" />
                  <Label htmlFor="basica">Básica (whey, creatina)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="intermediaria" id="intermediaria" />
                  <Label htmlFor="intermediaria">Intermediária</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="avancada" id="avancada" />
                  <Label htmlFor="avancada">Avançada</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="suplementosAtuais">Suplementos Atuais</Label>
              <Textarea
                id="suplementosAtuais"
                value={formData.suplementosAtuais}
                onChange={(e) => handleInputChange('suplementosAtuais', e.target.value)}
                placeholder="Liste os suplementos que você usa atualmente"
                rows={3}
              />
            </div>

            <div>
              <Label>Interesse em Novos Suplementos</Label>
              <RadioGroup
                value={formData.interesseNovos}
                onValueChange={(value) => handleInputChange('interesseNovos', value)}
                className="space-y-2 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sim" id="sim" />
                  <Label htmlFor="sim">Sim, estou interessado</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="talvez" id="talvez" />
                  <Label htmlFor="talvez">Talvez, dependendo da recomendação</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="nao" id="nao" />
                  <Label htmlFor="nao">Não, prefiro apenas alimentação</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              {React.createElement(steps[currentStep - 1].icon, { className: "h-5 w-5 text-primary" })}
              <span>{steps[currentStep - 1].title}</span>
            </CardTitle>
            <span className="text-sm text-muted-foreground">
              {currentStep}/{totalSteps}
            </span>
          </div>
          <div className="space-y-2">
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-muted-foreground">
              Preencha todas as informações para receber seu plano personalizado
            </p>
          </div>
        </CardHeader>
        
        <CardContent>
          {renderStep()}
        </CardContent>

        <div className="flex justify-between p-6 pt-0">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex items-center space-x-2"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Anterior</span>
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={loading}
            className="flex items-center space-x-2"
          >
            <span>{currentStep === totalSteps ? (loading ? 'Gerando Plano...' : 'Finalizar') : 'Próximo'}</span>
            {!loading && <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Anamnese;

