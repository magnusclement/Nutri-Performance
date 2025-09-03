from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from src.models.nutrition import db, NutriUser, Anamnese, NutritionCycle, MealPlan, ProgressRecord
from src.services.nutrition_agent import NutritionAgent
from datetime import datetime, timedelta
import json

nutrition_bp = Blueprint('nutrition', __name__)
agent = NutritionAgent()

@nutrition_bp.route('/users', methods=['POST'])
@cross_origin()
def create_user():
    """Criar novo usuário"""
    try:
        data = request.get_json()
        
        # Verificar se usuário já existe
        existing_user = NutriUser.query.filter_by(email=data['email']).first()
        if existing_user:
            return jsonify({'error': 'Usuário já existe'}), 400
        
        user = NutriUser(
            nome=data['nome'],
            email=data['email']
        )
        
        db.session.add(user)
        db.session.commit()
        
        return jsonify(user.to_dict()), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/users/<int:user_id>', methods=['GET'])
@cross_origin()
def get_user(user_id):
    """Obter dados do usuário"""
    try:
        user = NutriUser.query.get_or_404(user_id)
        return jsonify(user.to_dict())
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/anamnese', methods=['POST'])
@cross_origin()
def create_anamnese():
    """Criar nova anamnese"""
    try:
        data = request.get_json()
        
        anamnese = Anamnese(
            user_id=data['user_id'],
            idade=data['idade'],
            sexo=data['sexo'],
            peso=data['peso'],
            altura=data['altura'],
            percentual_gordura=data.get('percentual_gordura'),
            nivel_atividade=data['nivel_atividade'],
            objetivo=data['objetivo'],
            meta_peso=data.get('meta_peso'),
            prazo=data.get('prazo'),
            alergias=data.get('alergias'),
            numero_refeicoes=data.get('numero_refeicoes', 5),
            orcamento=data.get('orcamento'),
            frequencia_treino=data.get('frequencia_treino'),
            tipo_treino=data.get('tipo_treino'),
            duracao_sessao=data.get('duracao_sessao'),
            horario_preferencial=data.get('horario_preferencial'),
            experiencia_suplemento=data.get('experiencia_suplemento'),
            suplementos_atuais=data.get('suplementos_atuais'),
            interesse_novos=data.get('interesse_novos')
        )
        
        # Salvar restrições como JSON
        if 'restricoes' in data:
            anamnese.set_restricoes(data['restricoes'])
        
        db.session.add(anamnese)
        db.session.commit()
        
        return jsonify(anamnese.to_dict()), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/generate-plan', methods=['POST'])
@cross_origin()
def generate_nutrition_plan():
    """Gerar plano nutricional baseado na anamnese"""
    try:
        data = request.get_json()
        anamnese_id = data['anamnese_id']
        
        # Buscar anamnese
        anamnese = Anamnese.query.get_or_404(anamnese_id)
        anamnese_data = anamnese.to_dict()
        
        # Gerar plano usando o agente de nutrição
        plan_data = agent.generate_full_cycle_plan(anamnese_data)
        
        # Criar novo ciclo
        cycle = NutritionCycle(
            user_id=anamnese.user_id,
            anamnese_id=anamnese_id,
            cycle_number=1,  # Primeiro ciclo
            daily_calories=plan_data['nutritional_needs']['calories'],
            daily_protein=plan_data['nutritional_needs']['protein'],
            daily_carbs=plan_data['nutritional_needs']['carbs'],
            daily_fat=plan_data['nutritional_needs']['fat'],
            end_date=datetime.utcnow() + timedelta(days=45)
        )
        
        db.session.add(cycle)
        db.session.commit()
        
        # Salvar planos de refeições
        for day_num, meals in plan_data['meal_plans'].items():
            meal_plan = MealPlan(
                cycle_id=cycle.id,
                day_number=day_num
            )
            meal_plan.set_meals(meals)
            db.session.add(meal_plan)
        
        db.session.commit()
        
        return jsonify({
            'cycle': cycle.to_dict(),
            'nutritional_needs': plan_data['nutritional_needs'],
            'recommendations': plan_data['recommendations'],
            'message': 'Plano nutricional gerado com sucesso!'
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/cycles/<int:cycle_id>/meal-plan/<int:day>', methods=['GET'])
@cross_origin()
def get_meal_plan(cycle_id, day):
    """Obter plano de refeições para um dia específico"""
    try:
        meal_plan = MealPlan.query.filter_by(
            cycle_id=cycle_id, 
            day_number=day
        ).first_or_404()
        
        return jsonify(meal_plan.to_dict())
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/cycles/<int:cycle_id>/meal-plans', methods=['GET'])
@cross_origin()
def get_all_meal_plans(cycle_id):
    """Obter todos os planos de refeições de um ciclo"""
    try:
        meal_plans = MealPlan.query.filter_by(cycle_id=cycle_id).all()
        
        plans_dict = {}
        for plan in meal_plans:
            plans_dict[plan.day_number] = plan.get_meals()
        
        return jsonify(plans_dict)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/cycles/<int:cycle_id>', methods=['GET'])
@cross_origin()
def get_cycle(cycle_id):
    """Obter dados do ciclo"""
    try:
        cycle = NutritionCycle.query.get_or_404(cycle_id)
        return jsonify(cycle.to_dict())
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/users/<int:user_id>/cycles', methods=['GET'])
@cross_origin()
def get_user_cycles(user_id):
    """Obter todos os ciclos de um usuário"""
    try:
        cycles = NutritionCycle.query.filter_by(user_id=user_id).order_by(
            NutritionCycle.cycle_number.desc()
        ).all()
        
        return jsonify([cycle.to_dict() for cycle in cycles])
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/progress', methods=['POST'])
@cross_origin()
def record_progress():
    """Registrar progresso do usuário"""
    try:
        data = request.get_json()
        
        progress = ProgressRecord(
            cycle_id=data['cycle_id'],
            peso=data.get('peso'),
            percentual_gordura=data.get('percentual_gordura'),
            observacoes=data.get('observacoes')
        )
        
        if 'medidas' in data:
            progress.set_medidas(data['medidas'])
        
        if 'fotos' in data:
            progress.set_fotos(data['fotos'])
        
        db.session.add(progress)
        db.session.commit()
        
        return jsonify(progress.to_dict()), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/cycles/<int:cycle_id>/progress', methods=['GET'])
@cross_origin()
def get_cycle_progress(cycle_id):
    """Obter histórico de progresso de um ciclo"""
    try:
        progress_records = ProgressRecord.query.filter_by(
            cycle_id=cycle_id
        ).order_by(ProgressRecord.record_date.desc()).all()
        
        return jsonify([record.to_dict() for record in progress_records])
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/cycles/<int:cycle_id>/complete', methods=['POST'])
@cross_origin()
def complete_cycle():
    """Marcar ciclo como completo e preparar para novo ciclo"""
    try:
        cycle = NutritionCycle.query.get_or_404(cycle_id)
        cycle.status = 'completed'
        cycle.end_date = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'message': 'Ciclo completado com sucesso!',
            'cycle': cycle.to_dict()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@nutrition_bp.route('/test-agent', methods=['POST'])
@cross_origin()
def test_nutrition_agent():
    """Endpoint para testar o agente de nutrição"""
    try:
        # Dados de teste
        test_anamnese = {
            'idade': 28,
            'sexo': 'masculino',
            'peso': 75.0,
            'altura': 175.0,
            'nivel_atividade': 'moderado',
            'objetivo': 'hipertrofia',
            'numero_refeicoes': 5,
            'orcamento': 600,
            'restricoes': [],
            'alergias': 'Nenhuma',
            'frequencia_treino': '4x',
            'tipo_treino': 'musculacao',
            'horario_preferencial': 'manha'
        }
        
        # Calcular necessidades nutricionais
        nutritional_needs = agent.calculate_nutritional_needs(test_anamnese)
        
        # Gerar plano de refeições para o dia 1
        meal_plan = agent.generate_meal_plan(test_anamnese, nutritional_needs, 1)
        
        return jsonify({
            'nutritional_needs': nutritional_needs,
            'meal_plan': meal_plan,
            'message': 'Teste do agente executado com sucesso!'
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

