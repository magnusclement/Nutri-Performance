from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json

db = SQLAlchemy()

class NutriUser(db.Model):
    __tablename__ = 'nutri_users'
    
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relacionamentos
    anamneses = db.relationship('Anamnese', backref='user', lazy=True)
    cycles = db.relationship('NutritionCycle', backref='user', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'nome': self.nome,
            'email': self.email,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Anamnese(db.Model):
    __tablename__ = 'anamneses'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('nutri_users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Dados Pessoais
    idade = db.Column(db.Integer, nullable=False)
    sexo = db.Column(db.String(20), nullable=False)
    peso = db.Column(db.Float, nullable=False)
    altura = db.Column(db.Float, nullable=False)
    percentual_gordura = db.Column(db.Float)
    nivel_atividade = db.Column(db.String(50), nullable=False)
    
    # Objetivos
    objetivo = db.Column(db.String(50), nullable=False)
    meta_peso = db.Column(db.Float)
    prazo = db.Column(db.String(20))
    
    # Preferências Alimentares
    restricoes = db.Column(db.Text)  # JSON string
    alergias = db.Column(db.Text)
    numero_refeicoes = db.Column(db.Integer)
    orcamento = db.Column(db.Float)
    
    # Rotina de Treinos
    frequencia_treino = db.Column(db.String(20))
    tipo_treino = db.Column(db.String(50))
    duracao_sessao = db.Column(db.String(20))
    horario_preferencial = db.Column(db.String(20))
    
    # Suplementação
    experiencia_suplemento = db.Column(db.String(50))
    suplementos_atuais = db.Column(db.Text)
    interesse_novos = db.Column(db.String(20))
    
    def get_restricoes(self):
        if self.restricoes:
            return json.loads(self.restricoes)
        return []
    
    def set_restricoes(self, restricoes_list):
        self.restricoes = json.dumps(restricoes_list)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'idade': self.idade,
            'sexo': self.sexo,
            'peso': self.peso,
            'altura': self.altura,
            'percentual_gordura': self.percentual_gordura,
            'nivel_atividade': self.nivel_atividade,
            'objetivo': self.objetivo,
            'meta_peso': self.meta_peso,
            'prazo': self.prazo,
            'restricoes': self.get_restricoes(),
            'alergias': self.alergias,
            'numero_refeicoes': self.numero_refeicoes,
            'orcamento': self.orcamento,
            'frequencia_treino': self.frequencia_treino,
            'tipo_treino': self.tipo_treino,
            'duracao_sessao': self.duracao_sessao,
            'horario_preferencial': self.horario_preferencial,
            'experiencia_suplemento': self.experiencia_suplemento,
            'suplementos_atuais': self.suplementos_atuais,
            'interesse_novos': self.interesse_novos
        }

class NutritionCycle(db.Model):
    __tablename__ = 'nutrition_cycles'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('nutri_users.id'), nullable=False)
    anamnese_id = db.Column(db.Integer, db.ForeignKey('anamneses.id'), nullable=False)
    
    cycle_number = db.Column(db.Integer, nullable=False)  # 1, 2, 3...
    start_date = db.Column(db.DateTime, default=datetime.utcnow)
    end_date = db.Column(db.DateTime)
    status = db.Column(db.String(20), default='active')  # active, completed, cancelled
    
    # Metas nutricionais calculadas
    daily_calories = db.Column(db.Float)
    daily_protein = db.Column(db.Float)
    daily_carbs = db.Column(db.Float)
    daily_fat = db.Column(db.Float)
    
    # Relacionamentos
    meal_plans = db.relationship('MealPlan', backref='cycle', lazy=True)
    progress_records = db.relationship('ProgressRecord', backref='cycle', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'anamnese_id': self.anamnese_id,
            'cycle_number': self.cycle_number,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None,
            'status': self.status,
            'daily_calories': self.daily_calories,
            'daily_protein': self.daily_protein,
            'daily_carbs': self.daily_carbs,
            'daily_fat': self.daily_fat
        }

class MealPlan(db.Model):
    __tablename__ = 'meal_plans'
    
    id = db.Column(db.Integer, primary_key=True)
    cycle_id = db.Column(db.Integer, db.ForeignKey('nutrition_cycles.id'), nullable=False)
    day_number = db.Column(db.Integer, nullable=False)  # 1-45
    
    # Plano do dia em JSON
    meals_data = db.Column(db.Text, nullable=False)  # JSON com todas as refeições
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def get_meals(self):
        if self.meals_data:
            return json.loads(self.meals_data)
        return []
    
    def set_meals(self, meals_list):
        self.meals_data = json.dumps(meals_list, ensure_ascii=False)
    
    def to_dict(self):
        return {
            'id': self.id,
            'cycle_id': self.cycle_id,
            'day_number': self.day_number,
            'meals': self.get_meals(),
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class ProgressRecord(db.Model):
    __tablename__ = 'progress_records'
    
    id = db.Column(db.Integer, primary_key=True)
    cycle_id = db.Column(db.Integer, db.ForeignKey('nutrition_cycles.id'), nullable=False)
    
    record_date = db.Column(db.DateTime, default=datetime.utcnow)
    peso = db.Column(db.Float)
    percentual_gordura = db.Column(db.Float)
    medidas = db.Column(db.Text)  # JSON com medidas corporais
    fotos = db.Column(db.Text)  # JSON com URLs das fotos
    observacoes = db.Column(db.Text)
    
    def get_medidas(self):
        if self.medidas:
            return json.loads(self.medidas)
        return {}
    
    def set_medidas(self, medidas_dict):
        self.medidas = json.dumps(medidas_dict)
    
    def get_fotos(self):
        if self.fotos:
            return json.loads(self.fotos)
        return []
    
    def set_fotos(self, fotos_list):
        self.fotos = json.dumps(fotos_list)
    
    def to_dict(self):
        return {
            'id': self.id,
            'cycle_id': self.cycle_id,
            'record_date': self.record_date.isoformat() if self.record_date else None,
            'peso': self.peso,
            'percentual_gordura': self.percentual_gordura,
            'medidas': self.get_medidas(),
            'fotos': self.get_fotos(),
            'observacoes': self.observacoes
        }

