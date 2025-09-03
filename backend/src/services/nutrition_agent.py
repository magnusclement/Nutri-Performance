import openai
import json
from typing import Dict, List, Any
from datetime import datetime, timedelta

class NutritionAgent:
    """
    Agente especializado em nutrição esportiva que atua como coach,
    analisando anamneses e gerando planos de dieta personalizados.
    """
    
    def __init__(self):
        # O OpenAI API key já está configurado nas variáveis de ambiente
        self.client = openai.OpenAI()
    
    def calculate_nutritional_needs(self, anamnese_data: Dict) -> Dict[str, float]:
        """
        Calcula as necessidades nutricionais baseadas na anamnese.
        """
        # Dados básicos
        peso = anamnese_data['peso']
        altura = anamnese_data['altura']
        idade = anamnese_data['idade']
        sexo = anamnese_data['sexo']
        nivel_atividade = anamnese_data['nivel_atividade']
        objetivo = anamnese_data['objetivo']
        
        # Cálculo do TMB (Taxa Metabólica Basal) - Fórmula de Harris-Benedict revisada
        if sexo.lower() == 'masculino':
            tmb = 88.362 + (13.397 * peso) + (4.799 * altura) - (5.677 * idade)
        else:
            tmb = 447.593 + (9.247 * peso) + (3.098 * altura) - (4.330 * idade)
        
        # Fator de atividade
        fatores_atividade = {
            'sedentario': 1.2,
            'leve': 1.375,
            'moderado': 1.55,
            'intenso': 1.725,
            'extremo': 1.9
        }
        
        fator = fatores_atividade.get(nivel_atividade, 1.55)
        gasto_energetico = tmb * fator
        
        # Ajuste baseado no objetivo
        if objetivo == 'hipertrofia':
            calorias = gasto_energetico + 300  # Superávit calórico
            proteina_por_kg = 2.2
        elif objetivo == 'definicao':
            calorias = gasto_energetico - 300  # Déficit calórico
            proteina_por_kg = 2.5
        elif objetivo == 'performance':
            calorias = gasto_energetico + 100
            proteina_por_kg = 2.0
        else:  # manutenção
            calorias = gasto_energetico
            proteina_por_kg = 1.8
        
        # Cálculo dos macronutrientes
        proteina = peso * proteina_por_kg
        gordura = calorias * 0.25 / 9  # 25% das calorias em gordura
        carbs = (calorias - (proteina * 4) - (gordura * 9)) / 4
        
        return {
            'calories': round(calorias),
            'protein': round(proteina),
            'carbs': round(carbs),
            'fat': round(gordura)
        }
    
    def generate_meal_plan(self, anamnese_data: Dict, nutritional_needs: Dict, day_number: int = 1) -> List[Dict]:
        """
        Gera um plano de refeições para um dia específico.
        """
        
        # Prompt especializado para o agente de nutrição
        system_prompt = """
        Você é um especialista em nutrição esportiva com vasta experiência em prescrição de dietas para atletas e praticantes de musculação. 
        
        Sua missão é criar planos alimentares personalizados baseados em evidências científicas, considerando:
        - Fisiologia do exercício e metabolismo energético
        - Timing nutricional e distribuição de macronutrientes
        - Preferências alimentares e restrições
        - Praticidade e sustentabilidade do plano
        - Custo-benefício dos alimentos
        
        SEMPRE forneça:
        - Quantidades precisas dos ingredientes
        - Valores nutricionais calculados
        - Instruções de preparo simples
        - Timing adequado das refeições
        """
        
        user_prompt = f"""
        Crie um plano alimentar para o dia {day_number} baseado nos seguintes dados:
        
        PERFIL DO CLIENTE:
        - Idade: {anamnese_data['idade']} anos
        - Sexo: {anamnese_data['sexo']}
        - Peso: {anamnese_data['peso']} kg
        - Altura: {anamnese_data['altura']} cm
        - Objetivo: {anamnese_data['objetivo']}
        - Nível de atividade: {anamnese_data['nivel_atividade']}
        - Número de refeições: {anamnese_data.get('numero_refeicoes', 5)}
        - Orçamento mensal: R$ {anamnese_data.get('orcamento', 500)}
        
        RESTRIÇÕES E PREFERÊNCIAS:
        - Restrições: {anamnese_data.get('restricoes', [])}
        - Alergias: {anamnese_data.get('alergias', 'Nenhuma')}
        
        TREINO:
        - Frequência: {anamnese_data.get('frequencia_treino', '3x por semana')}
        - Tipo: {anamnese_data.get('tipo_treino', 'Musculação')}
        - Horário: {anamnese_data.get('horario_preferencial', 'Manhã')}
        
        METAS NUTRICIONAIS DIÁRIAS:
        - Calorias: {nutritional_needs['calories']} kcal
        - Proteína: {nutritional_needs['protein']} g
        - Carboidratos: {nutritional_needs['carbs']} g
        - Gorduras: {nutritional_needs['fat']} g
        
        INSTRUÇÕES:
        1. Distribua as refeições ao longo do dia considerando o horário de treino
        2. Priorize alimentos integrais e minimamente processados
        3. Inclua variedade de fontes proteicas, carboidratos e gorduras
        4. Considere o timing nutricional (pré e pós-treino)
        5. Mantenha-se dentro do orçamento especificado
        6. Respeite todas as restrições alimentares
        
        FORMATO DE RESPOSTA (JSON):
        {{
            "meals": [
                {{
                    "type": "Café da Manhã",
                    "time": "07:00",
                    "name": "Nome da refeição",
                    "ingredients": ["ingrediente 1", "ingrediente 2"],
                    "nutrition": {{
                        "calories": 400,
                        "protein": 30,
                        "carbs": 45,
                        "fat": 12
                    }},
                    "preparation": "Instruções de preparo",
                    "icon": "🥣"
                }}
            ]
        }}
        
        Crie {anamnese_data.get('numero_refeicoes', 5)} refeições balanceadas para este dia.
        """
        
        try:
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.7,
                max_tokens=2000
            )
            
            # Parse da resposta
            content = response.choices[0].message.content
            
            # Extrair JSON da resposta
            start_idx = content.find('{')
            end_idx = content.rfind('}') + 1
            json_str = content[start_idx:end_idx]
            
            meal_data = json.loads(json_str)
            return meal_data['meals']
            
        except Exception as e:
            print(f"Erro ao gerar plano de refeições: {e}")
            # Fallback com plano básico
            return self._generate_fallback_meal_plan(nutritional_needs)
    
    def _generate_fallback_meal_plan(self, nutritional_needs: Dict) -> List[Dict]:
        """
        Plano de refeições básico como fallback.
        """
        return [
            {
                "type": "Café da Manhã",
                "time": "07:00",
                "name": "Aveia com Frutas e Whey",
                "ingredients": [
                    "50g aveia em flocos",
                    "1 scoop whey protein",
                    "1 banana média",
                    "200ml leite desnatado"
                ],
                "nutrition": {
                    "calories": 420,
                    "protein": 32,
                    "carbs": 58,
                    "fat": 8
                },
                "preparation": "Misture todos os ingredientes e consuma imediatamente.",
                "icon": "🥣"
            },
            {
                "type": "Almoço",
                "time": "12:00",
                "name": "Frango com Arroz Integral",
                "ingredients": [
                    "150g peito de frango grelhado",
                    "80g arroz integral cozido",
                    "Salada verde mista",
                    "1 colher sopa azeite"
                ],
                "nutrition": {
                    "calories": 520,
                    "protein": 45,
                    "carbs": 42,
                    "fat": 18
                },
                "preparation": "Grelhe o frango temperado e sirva com arroz e salada.",
                "icon": "🍗"
            }
        ]
    
    def generate_full_cycle_plan(self, anamnese_data: Dict) -> Dict:
        """
        Gera um plano completo de 45 dias.
        """
        nutritional_needs = self.calculate_nutritional_needs(anamnese_data)
        
        # Gerar planos para os primeiros 7 dias (depois pode expandir)
        meal_plans = {}
        for day in range(1, 8):
            meal_plans[day] = self.generate_meal_plan(anamnese_data, nutritional_needs, day)
        
        return {
            'nutritional_needs': nutritional_needs,
            'meal_plans': meal_plans,
            'cycle_duration': 45,
            'recommendations': self._generate_recommendations(anamnese_data)
        }
    
    def _generate_recommendations(self, anamnese_data: Dict) -> List[str]:
        """
        Gera recomendações personalizadas baseadas na anamnese.
        """
        recommendations = []
        
        objetivo = anamnese_data.get('objetivo', '')
        experiencia_suplemento = anamnese_data.get('experiencia_suplemento', '')
        
        if objetivo == 'hipertrofia':
            recommendations.extend([
                "Mantenha um superávit calórico consistente",
                "Priorize o consumo de proteína em todas as refeições",
                "Hidrate-se adequadamente (35ml/kg de peso corporal)"
            ])
        
        if experiencia_suplemento in ['nenhuma', 'basica']:
            recommendations.extend([
                "Considere suplementar com whey protein pós-treino",
                "Creatina monohidratada pode auxiliar na performance",
                "Consulte um profissional antes de iniciar suplementação"
            ])
        
        return recommendations
    
    def analyze_progress_and_adjust(self, cycle_data: Dict, progress_data: List[Dict]) -> Dict:
        """
        Analisa o progresso e sugere ajustes no plano.
        """
        # Implementar lógica de análise de progresso
        # Por enquanto, retorna sugestões básicas
        
        return {
            'adjustments_needed': False,
            'suggestions': [
                "Continue seguindo o plano atual",
                "Monitore o peso semanalmente",
                "Registre como se sente durante os treinos"
            ]
        }

