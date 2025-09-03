import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  Clock, 
  Utensils, 
  ShoppingCart, 
  Info, 
  ChefHat,
  Apple,
  Zap,
  Target
} from 'lucide-react';

const MealPlan = () => {
  const [selectedDay, setSelectedDay] = useState(1);

  // Dados mockados do plano de dieta
  const mealPlan = {
    totalDays: 45,
    currentDay: 15,
    dailyTargets: {
      calories: 2200,
      protein: 165,
      carbs: 275,
      fat: 73
    },
    meals: {
      1: [
        {
          id: 1,
          type: 'Café da Manhã',
          time: '07:00',
          name: 'Aveia com Frutas Vermelhas e Whey',
          ingredients: [
            '50g aveia em flocos',
            '1 scoop whey protein vanilla',
            '100g frutas vermelhas',
            '1 colher sopa mel',
            '200ml leite desnatado'
          ],
          nutrition: {
            calories: 420,
            protein: 32,
            carbs: 58,
            fat: 8
          },
          preparation: 'Misture a aveia com o leite, adicione o whey protein e mexa bem. Finalize com as frutas vermelhas e mel.',
          icon: '🥣'
        },
        {
          id: 2,
          type: 'Lanche da Manhã',
          time: '10:00',
          name: 'Banana com Pasta de Amendoim',
          ingredients: [
            '1 banana média',
            '1 colher sopa pasta de amendoim integral'
          ],
          nutrition: {
            calories: 220,
            protein: 8,
            carbs: 32,
            fat: 9
          },
          preparation: 'Corte a banana em fatias e sirva com a pasta de amendoim.',
          icon: '🍌'
        },
        {
          id: 3,
          type: 'Almoço',
          time: '12:30',
          name: 'Frango Grelhado com Arroz Integral e Salada',
          ingredients: [
            '150g peito de frango',
            '80g arroz integral cozido',
            'Salada verde mista',
            '1 colher sopa azeite extra virgem',
            'Temperos naturais'
          ],
          nutrition: {
            calories: 520,
            protein: 45,
            carbs: 42,
            fat: 18
          },
          preparation: 'Grelhe o frango temperado. Sirva com arroz integral e salada temperada com azeite.',
          icon: '🍗'
        },
        {
          id: 4,
          type: 'Lanche da Tarde',
          time: '15:30',
          name: 'Iogurte Grego com Granola',
          ingredients: [
            '150g iogurte grego natural',
            '30g granola caseira',
            '1 colher chá mel'
          ],
          nutrition: {
            calories: 280,
            protein: 18,
            carbs: 28,
            fat: 12
          },
          preparation: 'Misture o iogurte com mel e finalize com granola.',
          icon: '🥛'
        },
        {
          id: 5,
          type: 'Jantar',
          time: '19:00',
          name: 'Salmão com Batata Doce e Brócolis',
          ingredients: [
            '120g filé de salmão',
            '100g batata doce assada',
            '150g brócolis no vapor',
            '1 colher chá azeite',
            'Ervas finas'
          ],
          nutrition: {
            calories: 480,
            protein: 35,
            carbs: 38,
            fat: 22
          },
          preparation: 'Asse o salmão com ervas. Sirva com batata doce assada e brócolis no vapor.',
          icon: '🐟'
        },
        {
          id: 6,
          type: 'Ceia',
          time: '21:30',
          name: 'Caseína com Amêndoas',
          ingredients: [
            '1 scoop caseína',
            '10 amêndoas',
            '200ml água'
          ],
          nutrition: {
            calories: 280,
            protein: 27,
            carbs: 8,
            fat: 14
          },
          preparation: 'Misture a caseína com água e sirva com as amêndoas.',
          icon: '🥜'
        }
      ]
    }
  };

  const todayMeals = mealPlan.meals[selectedDay] || [];
  const totalNutrition = todayMeals.reduce((total, meal) => ({
    calories: total.calories + meal.nutrition.calories,
    protein: total.protein + meal.nutrition.protein,
    carbs: total.carbs + meal.nutrition.carbs,
    fat: total.fat + meal.nutrition.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const shoppingList = [
    'Aveia em flocos - 500g',
    'Whey protein vanilla - 1 pote',
    'Frutas vermelhas - 300g',
    'Mel - 1 pote',
    'Leite desnatado - 1L',
    'Bananas - 6 unidades',
    'Pasta de amendoim integral - 1 pote',
    'Peito de frango - 1kg',
    'Arroz integral - 1kg',
    'Mix de folhas - 2 pacotes',
    'Azeite extra virgem - 500ml',
    'Iogurte grego natural - 500g',
    'Granola - 300g',
    'Salmão - 500g',
    'Batata doce - 1kg',
    'Brócolis - 500g',
    'Caseína - 1 pote',
    'Amêndoas - 200g'
  ];

  return (
    <div className="min-h-screen bg-background p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Plano de Dieta</h1>
          <p className="text-muted-foreground">Ciclo atual - Dia {mealPlan.currentDay}/{mealPlan.totalDays}</p>
        </div>
        <Button variant="outline" className="flex items-center space-x-2">
          <ShoppingCart className="h-4 w-4" />
          <span>Lista de Compras</span>
        </Button>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progresso do Ciclo</span>
            <span className="text-sm text-muted-foreground">
              {Math.round((mealPlan.currentDay / mealPlan.totalDays) * 100)}%
            </span>
          </div>
          <Progress value={(mealPlan.currentDay / mealPlan.totalDays) * 100} className="h-2" />
        </CardContent>
      </Card>

      {/* Daily Nutrition Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-primary" />
            <span>Resumo Nutricional - Dia {selectedDay}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Zap className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">Calorias</span>
              </div>
              <p className="text-lg font-bold">{totalNutrition.calories}</p>
              <p className="text-xs text-muted-foreground">Meta: {mealPlan.dailyTargets.calories}</p>
              <Progress 
                value={(totalNutrition.calories / mealPlan.dailyTargets.calories) * 100} 
                className="h-1 mt-1"
              />
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <span className="text-sm font-medium">Proteína</span>
              </div>
              <p className="text-lg font-bold">{totalNutrition.protein}g</p>
              <p className="text-xs text-muted-foreground">Meta: {mealPlan.dailyTargets.protein}g</p>
              <Progress 
                value={(totalNutrition.protein / mealPlan.dailyTargets.protein) * 100} 
                className="h-1 mt-1"
              />
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <span className="text-sm font-medium">Carboidratos</span>
              </div>
              <p className="text-lg font-bold">{totalNutrition.carbs}g</p>
              <p className="text-xs text-muted-foreground">Meta: {mealPlan.dailyTargets.carbs}g</p>
              <Progress 
                value={(totalNutrition.carbs / mealPlan.dailyTargets.carbs) * 100} 
                className="h-1 mt-1"
              />
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <span className="text-sm font-medium">Gorduras</span>
              </div>
              <p className="text-lg font-bold">{totalNutrition.fat}g</p>
              <p className="text-xs text-muted-foreground">Meta: {mealPlan.dailyTargets.fat}g</p>
              <Progress 
                value={(totalNutrition.fat / mealPlan.dailyTargets.fat) * 100} 
                className="h-1 mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Day Selector */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {[1, 2, 3, 4, 5, 6, 7].map((day) => (
          <Button
            key={day}
            variant={selectedDay === day ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedDay(day)}
            className="flex-shrink-0"
          >
            Dia {day}
          </Button>
        ))}
      </div>

      {/* Meals */}
      <div className="space-y-4">
        {todayMeals.map((meal) => (
          <Card key={meal.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{meal.icon}</span>
                  <div>
                    <CardTitle className="text-lg">{meal.type}</CardTitle>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{meal.time}</span>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary">{meal.nutrition.calories} kcal</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <h4 className="font-semibold mb-2">{meal.name}</h4>
              
              <Tabs defaultValue="ingredients" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="ingredients">Ingredientes</TabsTrigger>
                  <TabsTrigger value="nutrition">Nutrição</TabsTrigger>
                  <TabsTrigger value="preparation">Preparo</TabsTrigger>
                </TabsList>
                
                <TabsContent value="ingredients" className="mt-3">
                  <ul className="space-y-1">
                    {meal.ingredients.map((ingredient, index) => (
                      <li key={index} className="text-sm flex items-center space-x-2">
                        <span className="w-1 h-1 bg-primary rounded-full"></span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
                
                <TabsContent value="nutrition" className="mt-3">
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Calorias</p>
                      <p className="font-semibold">{meal.nutrition.calories}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Proteína</p>
                      <p className="font-semibold">{meal.nutrition.protein}g</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Carbs</p>
                      <p className="font-semibold">{meal.nutrition.carbs}g</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Gordura</p>
                      <p className="font-semibold">{meal.nutrition.fat}g</p>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="preparation" className="mt-3">
                  <div className="flex items-start space-x-2">
                    <ChefHat className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{meal.preparation}</p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Shopping List Modal Trigger */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-secondary" />
            <span>Lista de Compras Semanal</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {shoppingList.slice(0, 6).map((item, index) => (
              <div key={index} className="text-sm flex items-center space-x-2">
                <span className="w-1 h-1 bg-secondary rounded-full"></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full">
            Ver Lista Completa ({shoppingList.length} itens)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default MealPlan;

