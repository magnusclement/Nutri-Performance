# 🏗️ Blueprint Técnico - Nutri Performance

## 📋 Visão Geral

O **Nutri Performance** é um Progressive Web App (PWA) que funciona como um coach pessoal de nutrição esportiva. O sistema utiliza inteligência artificial para criar planos nutricionais personalizados em ciclos de 45 dias, com acompanhamento contínuo e re-avaliações automáticas.

## 🎯 Objetivos do Sistema

### Objetivo Principal
Fornecer um sistema completo de coaching nutricional esportivo que:
- Gere planos personalizados baseados em anamnese detalhada
- Acompanhe o progresso do usuário em ciclos de 45 dias
- Adapte automaticamente as recomendações baseadas na evolução
- Ofereça uma experiência de usuário excepcional em qualquer dispositivo

### Objetivos Específicos
1. **Personalização Máxima**: Cada plano deve ser único baseado no perfil individual
2. **Acompanhamento Inteligente**: Sistema deve detectar padrões e sugerir ajustes
3. **Facilidade de Uso**: Interface intuitiva para usuários de todos os níveis
4. **Escalabilidade**: Arquitetura preparada para crescimento
5. **Performance**: Carregamento rápido e experiência fluida

## 🏛️ Arquitetura do Sistema

### Arquitetura Geral
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend PWA  │    │   Backend API   │    │  External APIs  │
│     (React)     │◄──►│    (Flask)      │◄──►│   (OpenAI)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Service Worker  │    │   Database      │    │  AI Processing  │
│   (Offline)     │    │   (SQLite)      │    │   (GPT-4)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Componentes Principais

#### 1. Frontend PWA (React)
- **Framework**: React 18 com Vite
- **Styling**: Tailwind CSS + Shadcn/UI
- **State Management**: React Hooks + Context API
- **PWA Features**: Service Worker, Web App Manifest
- **Responsividade**: Mobile-first design

#### 2. Backend API (Flask)
- **Framework**: Flask com SQLAlchemy
- **Database**: SQLite (desenvolvimento) / PostgreSQL (produção)
- **AI Integration**: OpenAI GPT-4 API
- **Authentication**: JWT (futuro)
- **CORS**: Configurado para frontend

#### 3. Agente de Nutrição (IA)
- **Base**: OpenAI GPT-4
- **Especialização**: Prompt engineering para nutrição esportiva
- **Conhecimento**: Fisiologia, metabolismo, suplementação
- **Personalização**: Cálculos baseados em fórmulas científicas

## 📊 Modelo de Dados

### Entidades Principais

#### User (Usuário)
```python
class User:
    id: int
    name: str
    email: str
    created_at: datetime
    last_login: datetime
```

#### Anamnese
```python
class Anamnese:
    id: int
    user_id: int
    # Dados Pessoais
    nome: str
    idade: int
    sexo: str
    peso: float
    altura: float
    percentual_gordura: float
    
    # Objetivos
    objetivo: str  # hipertrofia, definicao, performance
    meta_peso: float
    prazo_desejado: str
    
    # Preferências Alimentares
    restricoes_alimentares: list
    alergias: str
    numero_refeicoes: int
    orcamento_mensal: float
    
    # Rotina de Treinos
    frequencia_treino: str
    tipo_treino: str
    duracao_sessao: str
    horario_preferencial: str
    
    # Suplementação
    experiencia_suplementos: str
    suplementos_atuais: str
    interesse_novos_suplementos: str
    
    created_at: datetime
```

#### NutritionCycle (Ciclo Nutricional)
```python
class NutritionCycle:
    id: int
    user_id: int
    anamnese_id: int
    cycle_number: int
    
    # Dados Nutricionais
    daily_calories: float
    daily_protein: float
    daily_carbs: float
    daily_fat: float
    
    # Controle de Ciclo
    start_date: datetime
    end_date: datetime
    status: str  # active, completed, expired
    completion_date: datetime
    completion_notes: str
    extension_notes: str
```

#### MealPlan (Plano de Refeições)
```python
class MealPlan:
    id: int
    cycle_id: int
    day_of_cycle: int
    
    # Refeições
    breakfast: json
    morning_snack: json
    lunch: json
    afternoon_snack: json
    dinner: json
    evening_snack: json
    
    # Totais do Dia
    total_calories: float
    total_protein: float
    total_carbs: float
    total_fat: float
```

#### ProgressRecord (Registro de Progresso)
```python
class ProgressRecord:
    id: int
    cycle_id: int
    record_date: datetime
    
    # Medidas
    peso: float
    percentual_gordura: float
    medidas_corporais: json
    
    # Feedback
    energia_nivel: int  # 1-10
    humor: int  # 1-10
    qualidade_sono: int  # 1-10
    aderencia_dieta: int  # 1-10
    
    # Observações
    observacoes: str
    fotos_progresso: list
```

## 🔄 Fluxos de Sistema

### Fluxo Principal - Novo Usuário

1. **Cadastro/Login**
   - Usuário acessa o PWA
   - Realiza cadastro básico
   - Sistema cria perfil inicial

2. **Anamnese Inicial**
   - Formulário em 5 etapas
   - Validação em tempo real
   - Armazenamento completo dos dados

3. **Geração do Plano**
   - Agente IA processa anamnese
   - Calcula necessidades nutricionais
   - Gera plano de 45 dias personalizado

4. **Início do Ciclo**
   - Sistema cria novo ciclo
   - Dashboard é populado
   - Notificações são configuradas

### Fluxo de Acompanhamento

1. **Uso Diário**
   - Usuário acessa dashboard
   - Visualiza refeições do dia
   - Marca refeições como concluídas
   - Registra progresso (opcional)

2. **Monitoramento Semanal**
   - Sistema analisa aderência
   - Gera relatórios de progresso
   - Sugere ajustes se necessário

3. **Avaliação de Meio de Ciclo**
   - Análise automática aos 22 dias
   - Comparação com objetivos
   - Recomendações de ajustes

### Fluxo de Renovação de Ciclo

1. **Detecção de Fim de Ciclo**
   - Sistema monitora data de término
   - Notifica usuário 7 dias antes
   - Prepara nova anamnese

2. **Re-avaliação**
   - Nova anamnese simplificada
   - Análise de progresso do ciclo anterior
   - Ajuste de objetivos se necessário

3. **Novo Ciclo**
   - Geração de novo plano
   - Incorporação de aprendizados
   - Início automático do próximo ciclo

## 🧠 Agente de Nutrição (IA)

### Especialização do Agente

O agente é especializado através de prompt engineering avançado que inclui:

#### Base de Conhecimento
- **Fisiologia do Exercício**: Metabolismo energético, adaptações ao treinamento
- **Nutrição Esportiva**: Macronutrientes, timing nutricional, hidratação
- **Suplementação**: Recursos ergogênicos, protocolos, segurança
- **Composição Corporal**: Métodos de avaliação, metas realistas

#### Cálculos Nutricionais
```python
# Exemplo de cálculo de TMB (Taxa Metabólica Basal)
def calculate_bmr(weight, height, age, sex):
    if sex == 'masculino':
        return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    else:
        return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)

# Cálculo de necessidades calóricas
def calculate_calories(bmr, activity_level, goal):
    activity_multipliers = {
        'sedentario': 1.2,
        'leve': 1.375,
        'moderado': 1.55,
        'intenso': 1.725,
        'muito_intenso': 1.9
    }
    
    tdee = bmr * activity_multipliers[activity_level]
    
    goal_adjustments = {
        'definicao': -0.15,  # Déficit de 15%
        'manutencao': 0,
        'hipertrofia': 0.10  # Superávit de 10%
    }
    
    return tdee * (1 + goal_adjustments[goal])
```

#### Distribuição de Macronutrientes
```python
def calculate_macros(calories, goal, weight):
    if goal == 'hipertrofia':
        protein_per_kg = 2.2
        fat_percentage = 0.25
    elif goal == 'definicao':
        protein_per_kg = 2.5
        fat_percentage = 0.20
    else:  # performance
        protein_per_kg = 2.0
        fat_percentage = 0.30
    
    protein_g = weight * protein_per_kg
    fat_g = (calories * fat_percentage) / 9
    carbs_g = (calories - (protein_g * 4) - (fat_g * 9)) / 4
    
    return {
        'protein': protein_g,
        'carbs': carbs_g,
        'fat': fat_g
    }
```

### Personalização Avançada

#### Fatores de Personalização
1. **Perfil Individual**: Idade, sexo, composição corporal
2. **Objetivos Específicos**: Hipertrofia, definição, performance
3. **Preferências Alimentares**: Restrições, alergias, orçamento
4. **Rotina de Treinos**: Frequência, intensidade, timing
5. **Histórico de Progresso**: Ciclos anteriores, adaptações

#### Adaptações Inteligentes
- **Progressão de Calorias**: Ajustes baseados no progresso
- **Variação de Macros**: Adaptação conforme resposta individual
- **Timing Nutricional**: Otimização para treinos
- **Suplementação**: Recomendações baseadas em objetivos

## 🎨 Design System

### Paleta de Cores
```css
:root {
  /* Cores Primárias */
  --primary: #22c55e;      /* Verde vibrante */
  --secondary: #3b82f6;    /* Azul confiável */
  --accent: #f59e0b;       /* Laranja energia */
  
  /* Cores Neutras */
  --background: #ffffff;
  --foreground: #0f172a;
  --muted: #f1f5f9;
  --muted-foreground: #64748b;
  
  /* Estados */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
}
```

### Tipografia
- **Fonte Principal**: Inter (Google Fonts)
- **Hierarquia**: H1 (32px), H2 (24px), H3 (20px), Body (16px), Small (14px)
- **Peso**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Componentes Base
- **Cards**: Containers com sombra sutil e bordas arredondadas
- **Buttons**: Estados hover, focus e disabled bem definidos
- **Forms**: Validação visual em tempo real
- **Progress**: Barras de progresso animadas
- **Badges**: Indicadores de status coloridos

### Responsividade
```css
/* Breakpoints */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
```

## 📱 PWA Features

### Service Worker
```javascript
// Estratégia de cache
const CACHE_NAME = 'nutri-performance-v1';
const urlsToCache = [
  '/',
  '/static/css/main.css',
  '/static/js/main.js',
  '/manifest.json'
];

// Cache first para assets estáticos
// Network first para dados dinâmicos
```

### Web App Manifest
```json
{
  "name": "Nutri Performance",
  "short_name": "NutriPerf",
  "description": "Seu coach de nutrição esportiva",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#22c55e",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Funcionalidades Offline
- **Cache de Interface**: Componentes principais funcionam offline
- **Sincronização**: Dados são sincronizados quando conexão retorna
- **Notificações**: Push notifications para lembretes
- **Armazenamento Local**: IndexedDB para dados críticos

## 🔒 Segurança e Privacidade

### Proteção de Dados
- **Criptografia**: Dados sensíveis criptografados em repouso
- **HTTPS**: Comunicação sempre segura
- **Sanitização**: Inputs validados e sanitizados
- **Rate Limiting**: Proteção contra abuso de API

### Privacidade
- **LGPD Compliance**: Conformidade com lei de proteção de dados
- **Consentimento**: Usuário controla seus dados
- **Anonimização**: Dados analíticos anonimizados
- **Direito ao Esquecimento**: Exclusão completa de dados

### Autenticação (Futuro)
```python
# JWT Implementation
def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(hours=24)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')
```

## 📈 Monitoramento e Analytics

### Métricas de Performance
- **Core Web Vitals**: LCP, FID, CLS
- **Tempo de Carregamento**: TTFB, FCP, TTI
- **Tamanho de Bundle**: JavaScript, CSS, Assets
- **Cache Hit Rate**: Eficiência do cache

### Métricas de Negócio
- **Engajamento**: Tempo na aplicação, páginas visitadas
- **Retenção**: Usuários ativos diários/mensais
- **Conversão**: Taxa de conclusão de anamnese
- **Satisfação**: NPS, feedback dos usuários

### Ferramentas
- **Google Analytics**: Comportamento do usuário
- **Sentry**: Monitoramento de erros
- **Lighthouse**: Auditoria de performance
- **Custom Metrics**: Métricas específicas do negócio

## 🚀 Deployment e DevOps

### Ambientes
1. **Development**: Desenvolvimento local
2. **Staging**: Testes e validação
3. **Production**: Ambiente de produção

### CI/CD Pipeline
```yaml
# GitHub Actions
name: Deploy Nutri Performance
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm test
  
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build frontend
        run: npm run build
      - name: Deploy to production
        run: ./scripts/deploy.sh
```

### Infraestrutura
- **Frontend**: CDN para assets estáticos
- **Backend**: Container Docker em cloud
- **Database**: PostgreSQL gerenciado
- **Monitoring**: Uptime e performance

## 🔮 Roadmap Técnico

### Fase 1 - MVP (Atual)
- [x] Sistema básico de anamnese
- [x] Agente de nutrição com IA
- [x] Ciclos de 45 dias
- [x] Interface PWA responsiva

### Fase 2 - Melhorias (Próximos 3 meses)
- [ ] Sistema de autenticação
- [ ] Notificações push
- [ ] Modo offline completo
- [ ] Integração com wearables

### Fase 3 - Expansão (6 meses)
- [ ] Marketplace de receitas
- [ ] Comunidade de usuários
- [ ] Integração com delivery
- [ ] IA de reconhecimento de alimentos

### Fase 4 - Escala (12 meses)
- [ ] Multi-idioma
- [ ] Versão para profissionais
- [ ] API pública
- [ ] Programa de afiliados

## 📚 Referências Técnicas

### Documentação
- [React Documentation](https://react.dev/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [OpenAI API](https://platform.openai.com/docs)
- [PWA Guidelines](https://web.dev/progressive-web-apps/)

### Padrões e Boas Práticas
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [REST API Design](https://restfulapi.net/)
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [Python PEP 8](https://pep8.org/)

---

Este blueprint serve como guia técnico completo para o desenvolvimento e manutenção do Nutri Performance. Deve ser atualizado conforme o projeto evolui.

