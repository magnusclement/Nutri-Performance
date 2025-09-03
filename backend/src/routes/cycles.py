from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from src.services.cycle_manager import CycleManager
from src.models.nutrition import db, NutritionCycle, Anamnese
from datetime import datetime

cycles_bp = Blueprint('cycles', __name__)
cycle_manager = CycleManager()

@cycles_bp.route('/status/<int:cycle_id>', methods=['GET'])
@cross_origin()
def get_cycle_status(cycle_id):
    """Obter status de um ciclo específico"""
    try:
        status = cycle_manager.get_cycle_status(cycle_id)
        return jsonify(status)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/user/<int:user_id>/active', methods=['GET'])
@cross_origin()
def get_user_active_cycle(user_id):
    """Obter ciclo ativo de um usuário"""
    try:
        cycle = cycle_manager.get_user_active_cycle(user_id)
        if cycle:
            return jsonify(cycle)
        else:
            return jsonify({'message': 'Nenhum ciclo ativo encontrado'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/check-renewals', methods=['GET'])
@cross_origin()
def check_cycles_needing_renewal():
    """Verificar ciclos que precisam de renovação"""
    try:
        cycles = cycle_manager.check_cycles_needing_renewal()
        return jsonify({
            'cycles_needing_renewal': cycles,
            'total_count': len(cycles)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/complete/<int:cycle_id>', methods=['POST'])
@cross_origin()
def complete_cycle(cycle_id):
    """Completar um ciclo"""
    try:
        data = request.get_json() or {}
        completion_notes = data.get('completion_notes', '')
        
        result = cycle_manager.complete_cycle(cycle_id, completion_notes)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/start-new', methods=['POST'])
@cross_origin()
def start_new_cycle():
    """Iniciar um novo ciclo"""
    try:
        data = request.get_json()
        user_id = data['user_id']
        anamnese_id = data['anamnese_id']
        
        result = cycle_manager.start_new_cycle(user_id, anamnese_id)
        return jsonify(result), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/analyze/<int:cycle_id>', methods=['GET'])
@cross_origin()
def analyze_cycle_progress(cycle_id):
    """Analisar progresso de um ciclo"""
    try:
        analysis = cycle_manager.analyze_cycle_progress(cycle_id)
        return jsonify(analysis)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/renewal-suggestions/<int:user_id>', methods=['GET'])
@cross_origin()
def get_renewal_suggestions(user_id):
    """Obter sugestões para renovação de ciclo"""
    try:
        suggestions = cycle_manager.get_renewal_suggestions(user_id)
        return jsonify(suggestions)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/notifications/<int:user_id>', methods=['GET'])
@cross_origin()
def get_cycle_notifications(user_id):
    """Obter notificações do ciclo para um usuário"""
    try:
        notifications = cycle_manager.schedule_cycle_notifications(user_id)
        return jsonify(notifications)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/dashboard/<int:user_id>', methods=['GET'])
@cross_origin()
def get_cycle_dashboard(user_id):
    """Obter dados completos do dashboard de ciclos"""
    try:
        # Ciclo ativo
        active_cycle = cycle_manager.get_user_active_cycle(user_id)
        
        # Sugestões de renovação
        renewal_suggestions = cycle_manager.get_renewal_suggestions(user_id)
        
        # Notificações
        notifications = cycle_manager.schedule_cycle_notifications(user_id)
        
        # Análise de progresso se houver ciclo ativo
        progress_analysis = None
        if active_cycle:
            progress_analysis = cycle_manager.analyze_cycle_progress(active_cycle['cycle_id'])
        
        return jsonify({
            'active_cycle': active_cycle,
            'renewal_suggestions': renewal_suggestions,
            'notifications': notifications,
            'progress_analysis': progress_analysis
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/history/<int:user_id>', methods=['GET'])
@cross_origin()
def get_cycle_history(user_id):
    """Obter histórico de ciclos de um usuário"""
    try:
        cycles = NutritionCycle.query.filter_by(
            user_id=user_id
        ).order_by(NutritionCycle.cycle_number.desc()).all()
        
        history = []
        for cycle in cycles:
            cycle_data = cycle.to_dict()
            
            # Adicionar informações da anamnese
            if cycle.anamnese:
                cycle_data['anamnese_summary'] = {
                    'objetivo': cycle.anamnese.objetivo,
                    'peso_inicial': cycle.anamnese.peso,
                    'meta_peso': cycle.anamnese.meta_peso
                }
            
            # Adicionar status do ciclo
            status = cycle_manager.get_cycle_status(cycle.id)
            cycle_data['status_info'] = status
            
            history.append(cycle_data)
        
        return jsonify({
            'cycles': history,
            'total_cycles': len(history)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@cycles_bp.route('/extend/<int:cycle_id>', methods=['POST'])
@cross_origin()
def extend_cycle(cycle_id):
    """Estender um ciclo por mais dias"""
    try:
        data = request.get_json()
        additional_days = data.get('additional_days', 15)  # Padrão: 15 dias
        reason = data.get('reason', 'Extensão solicitada pelo usuário')
        
        cycle = NutritionCycle.query.get(cycle_id)
        if not cycle:
            return jsonify({'error': 'Ciclo não encontrado'}), 404
        
        if cycle.status != 'active':
            return jsonify({'error': 'Apenas ciclos ativos podem ser estendidos'}), 400
        
        # Estender a data de fim
        cycle.end_date = cycle.end_date + timedelta(days=additional_days)
        cycle.extension_notes = reason
        
        db.session.commit()
        
        return jsonify({
            'message': f'Ciclo estendido por {additional_days} dias',
            'new_end_date': cycle.end_date.isoformat(),
            'cycle': cycle.to_dict()
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

