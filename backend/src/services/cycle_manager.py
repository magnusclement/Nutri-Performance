from datetime import datetime, timedelta
from typing import Dict, List, Optional
from src.models.nutrition import db, NutritionCycle, Anamnese, ProgressRecord
from src.services.nutrition_agent import NutritionAgent

class CycleManager:
    """
    Gerenciador de ciclos de 45 dias para o NutriCoach.
    Responsável por monitorar progresso, detectar fim de ciclos e gerar novos planos.
    """
    
    def __init__(self):
        self.agent = NutritionAgent()
    
    def get_cycle_status(self, cycle_id: int) -> Dict:
        """
        Retorna o status atual de um ciclo.
        """
        cycle = NutritionCycle.query.get(cycle_id)
        if not cycle:
            return {'error': 'Ciclo não encontrado'}
        
        now = datetime.utcnow()
        days_elapsed = (now - cycle.start_date).days
        days_remaining = 45 - days_elapsed
        
        # Calcular progresso percentual
        progress_percentage = min((days_elapsed / 45) * 100, 100)
        
        # Determinar fase do ciclo
        if days_remaining > 7:
            phase = 'active'
        elif days_remaining > 0:
            phase = 'ending_soon'
        else:
            phase = 'expired'
        
        return {
            'cycle_id': cycle_id,
            'cycle_number': cycle.cycle_number,
            'days_elapsed': days_elapsed,
            'days_remaining': max(days_remaining, 0),
            'progress_percentage': round(progress_percentage, 1),
            'phase': phase,
            'start_date': cycle.start_date.isoformat(),
            'end_date': cycle.end_date.isoformat(),
            'status': cycle.status
        }
    
    def get_user_active_cycle(self, user_id: int) -> Optional[Dict]:
        """
        Retorna o ciclo ativo de um usuário.
        """
        cycle = NutritionCycle.query.filter_by(
            user_id=user_id, 
            status='active'
        ).order_by(NutritionCycle.cycle_number.desc()).first()
        
        if not cycle:
            return None
        
        return self.get_cycle_status(cycle.id)
    
    def check_cycles_needing_renewal(self) -> List[Dict]:
        """
        Verifica ciclos que estão próximos do fim ou expiraram.
        """
        now = datetime.utcnow()
        warning_date = now + timedelta(days=7)  # 7 dias antes do fim
        
        cycles_ending = NutritionCycle.query.filter(
            NutritionCycle.status == 'active',
            NutritionCycle.end_date <= warning_date
        ).all()
        
        results = []
        for cycle in cycles_ending:
            status = self.get_cycle_status(cycle.id)
            results.append({
                'user_id': cycle.user_id,
                'cycle_status': status,
                'needs_renewal': status['phase'] in ['ending_soon', 'expired']
            })
        
        return results
    
    def complete_cycle(self, cycle_id: int, completion_notes: str = None) -> Dict:
        """
        Marca um ciclo como completo.
        """
        cycle = NutritionCycle.query.get(cycle_id)
        if not cycle:
            return {'error': 'Ciclo não encontrado'}
        
        cycle.status = 'completed'
        cycle.completion_date = datetime.utcnow()
        cycle.completion_notes = completion_notes
        
        db.session.commit()
        
        return {
            'message': 'Ciclo completado com sucesso',
            'cycle_id': cycle_id,
            'completion_date': cycle.completion_date.isoformat()
        }
    
    def start_new_cycle(self, user_id: int, anamnese_id: int) -> Dict:
        """
        Inicia um novo ciclo baseado em uma nova anamnese.
        """
        # Buscar anamnese
        anamnese = Anamnese.query.get(anamnese_id)
        if not anamnese:
            return {'error': 'Anamnese não encontrada'}
        
        # Completar ciclo anterior se existir
        previous_cycle = NutritionCycle.query.filter_by(
            user_id=user_id,
            status='active'
        ).first()
        
        if previous_cycle:
            self.complete_cycle(previous_cycle.id, 'Ciclo completado automaticamente para início de novo ciclo')
        
        # Determinar número do próximo ciclo
        last_cycle = NutritionCycle.query.filter_by(
            user_id=user_id
        ).order_by(NutritionCycle.cycle_number.desc()).first()
        
        next_cycle_number = (last_cycle.cycle_number + 1) if last_cycle else 1
        
        # Gerar novo plano usando o agente
        anamnese_data = anamnese.to_dict()
        plan_data = self.agent.generate_full_cycle_plan(anamnese_data)
        
        # Criar novo ciclo
        new_cycle = NutritionCycle(
            user_id=user_id,
            anamnese_id=anamnese_id,
            cycle_number=next_cycle_number,
            daily_calories=plan_data['nutritional_needs']['calories'],
            daily_protein=plan_data['nutritional_needs']['protein'],
            daily_carbs=plan_data['nutritional_needs']['carbs'],
            daily_fat=plan_data['nutritional_needs']['fat'],
            end_date=datetime.utcnow() + timedelta(days=45),
            status='active'
        )
        
        db.session.add(new_cycle)
        db.session.commit()
        
        return {
            'message': 'Novo ciclo iniciado com sucesso',
            'cycle': new_cycle.to_dict(),
            'nutritional_needs': plan_data['nutritional_needs'],
            'recommendations': plan_data['recommendations']
        }
    
    def analyze_cycle_progress(self, cycle_id: int) -> Dict:
        """
        Analisa o progresso de um ciclo baseado nos registros de progresso.
        """
        cycle = NutritionCycle.query.get(cycle_id)
        if not cycle:
            return {'error': 'Ciclo não encontrado'}
        
        # Buscar registros de progresso
        progress_records = ProgressRecord.query.filter_by(
            cycle_id=cycle_id
        ).order_by(ProgressRecord.record_date.asc()).all()
        
        if not progress_records:
            return {
                'cycle_id': cycle_id,
                'analysis': 'Nenhum registro de progresso encontrado',
                'recommendations': ['Registre seu progresso regularmente para melhor acompanhamento']
            }
        
        # Análise básica
        first_record = progress_records[0]
        last_record = progress_records[-1]
        
        weight_change = None
        if first_record.peso and last_record.peso:
            weight_change = last_record.peso - first_record.peso
        
        fat_change = None
        if first_record.percentual_gordura and last_record.percentual_gordura:
            fat_change = last_record.percentual_gordura - first_record.percentual_gordura
        
        # Gerar recomendações baseadas no progresso
        recommendations = []
        
        if weight_change is not None:
            if cycle.anamnese.objetivo == 'hipertrofia' and weight_change > 0:
                recommendations.append('Excelente! Você está ganhando peso conforme o objetivo.')
            elif cycle.anamnese.objetivo == 'definicao' and weight_change < 0:
                recommendations.append('Ótimo progresso! Você está perdendo peso conforme planejado.')
            elif weight_change == 0:
                recommendations.append('Peso estável. Considere ajustar as calorias se necessário.')
        
        if fat_change is not None:
            if fat_change < 0:
                recommendations.append('Redução no percentual de gordura detectada. Continue assim!')
            elif fat_change > 2:
                recommendations.append('Aumento significativo na gordura corporal. Revise a dieta.')
        
        return {
            'cycle_id': cycle_id,
            'total_records': len(progress_records),
            'weight_change': weight_change,
            'fat_change': fat_change,
            'first_record_date': first_record.record_date.isoformat(),
            'last_record_date': last_record.record_date.isoformat(),
            'recommendations': recommendations if recommendations else ['Continue seguindo o plano atual']
        }
    
    def get_renewal_suggestions(self, user_id: int) -> Dict:
        """
        Gera sugestões para renovação de ciclo baseado no histórico do usuário.
        """
        # Buscar ciclos anteriores
        previous_cycles = NutritionCycle.query.filter_by(
            user_id=user_id
        ).order_by(NutritionCycle.cycle_number.desc()).limit(3).all()
        
        if not previous_cycles:
            return {
                'suggestions': ['Este será seu primeiro ciclo. Siga as recomendações iniciais.']
            }
        
        suggestions = []
        
        # Analisar padrões dos ciclos anteriores
        last_cycle = previous_cycles[0]
        
        # Sugestões baseadas no objetivo anterior
        if last_cycle.anamnese.objetivo == 'hipertrofia':
            suggestions.append('Considere manter o foco em hipertrofia ou mudar para definição se atingiu o peso desejado.')
        elif last_cycle.anamnese.objetivo == 'definicao':
            suggestions.append('Avalie se atingiu o percentual de gordura desejado para decidir o próximo objetivo.')
        
        # Sugestões baseadas na duração dos ciclos
        completed_cycles = [c for c in previous_cycles if c.status == 'completed']
        if len(completed_cycles) >= 2:
            suggestions.append('Você já completou múltiplos ciclos. Considere objetivos mais específicos.')
        
        suggestions.append('Atualize suas medidas e peso atual para um plano mais preciso.')
        suggestions.append('Revise suas preferências alimentares e restrições.')
        
        return {
            'previous_cycles_count': len(previous_cycles),
            'last_objective': last_cycle.anamnese.objetivo,
            'suggestions': suggestions
        }
    
    def schedule_cycle_notifications(self, user_id: int) -> Dict:
        """
        Agenda notificações para o usuário sobre o status do ciclo.
        """
        active_cycle = self.get_user_active_cycle(user_id)
        
        if not active_cycle:
            return {'message': 'Nenhum ciclo ativo encontrado'}
        
        notifications = []
        
        if active_cycle['phase'] == 'ending_soon':
            notifications.append({
                'type': 'cycle_ending',
                'message': f'Seu ciclo termina em {active_cycle["days_remaining"]} dias. Prepare-se para uma nova anamnese.',
                'action_required': True
            })
        elif active_cycle['phase'] == 'expired':
            notifications.append({
                'type': 'cycle_expired',
                'message': 'Seu ciclo expirou. Faça uma nova anamnese para continuar seu progresso.',
                'action_required': True
            })
        else:
            # Notificações de progresso regulares
            if active_cycle['days_elapsed'] % 7 == 0:  # A cada semana
                notifications.append({
                    'type': 'weekly_progress',
                    'message': f'Semana {active_cycle["days_elapsed"] // 7} do seu ciclo. Como está se sentindo?',
                    'action_required': False
                })
        
        return {
            'user_id': user_id,
            'cycle_status': active_cycle,
            'notifications': notifications
        }

