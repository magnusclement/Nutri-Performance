# 📡 API Documentation - Nutri Performance

## 🌐 Base URL
```
Development: http://localhost:5000/api
Production: https://api.nutriperformance.com/api
```

## 🔐 Authentication
Currently, the API operates without authentication for MVP. JWT authentication will be implemented in Phase 1.

```http
# Future authentication header
Authorization: Bearer <jwt_token>
```

## 📋 API Endpoints

### 🏥 Health Check

#### GET /health
Check API health status.

**Response:**
```json
{
  "status": "healthy",
  "service": "NutriCoach Backend"
}
```

---

### 👤 User Management

#### POST /api/users
Create a new user.

**Request Body:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "João Silva",
  "email": "joao@email.com",
  "created_at": "2024-09-03T00:00:00Z"
}
```

#### GET /api/users/{user_id}
Get user details.

**Response:**
```json
{
  "id": 1,
  "name": "João Silva",
  "email": "joao@email.com",
  "created_at": "2024-09-03T00:00:00Z",
  "last_login": "2024-09-03T12:00:00Z"
}
```

---

### 📋 Anamnesis Management

#### POST /api/anamnese
Submit a new anamnesis.

**Request Body:**
```json
{
  "user_id": 1,
  "nome": "João Silva",
  "idade": 28,
  "sexo": "masculino",
  "peso": 75.0,
  "altura": 175,
  "percentual_gordura": 15.0,
  "objetivo": "hipertrofia",
  "meta_peso": 80.0,
  "prazo_desejado": "6_meses",
  "restricoes_alimentares": ["vegetariano"],
  "alergias": "Nenhuma",
  "numero_refeicoes": 5,
  "orcamento_mensal": 500.0,
  "frequencia_treino": "5_dias",
  "tipo_treino": "musculacao",
  "duracao_sessao": "60_90_min",
  "horario_preferencial": "manha",
  "experiencia_suplementos": "basica",
  "suplementos_atuais": "Whey protein, Creatina",
  "interesse_novos_suplementos": "sim"
}
```

**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "created_at": "2024-09-03T00:00:00Z",
  "message": "Anamnese criada com sucesso"
}
```

#### GET /api/anamnese/{anamnese_id}
Get anamnesis details.

**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "nome": "João Silva",
  "idade": 28,
  "sexo": "masculino",
  "peso": 75.0,
  "altura": 175,
  "percentual_gordura": 15.0,
  "objetivo": "hipertrofia",
  "meta_peso": 80.0,
  "prazo_desejado": "6_meses",
  "restricoes_alimentares": ["vegetariano"],
  "alergias": "Nenhuma",
  "numero_refeicoes": 5,
  "orcamento_mensal": 500.0,
  "frequencia_treino": "5_dias",
  "tipo_treino": "musculacao",
  "duracao_sessao": "60_90_min",
  "horario_preferencial": "manha",
  "experiencia_suplementos": "basica",
  "suplementos_atuais": "Whey protein, Creatina",
  "interesse_novos_suplementos": "sim",
  "created_at": "2024-09-03T00:00:00Z"
}
```

---

### 🤖 Nutrition Agent

#### POST /api/generate-plan
Generate a nutrition plan based on anamnesis.

**Request Body:**
```json
{
  "anamnese_id": 1
}
```

**Response:**
```json
{
  "nutritional_needs": {
    "calories": 3050,
    "protein": 165,
    "carbs": 380,
    "fat": 102
  },
  "meal_plan": {
    "breakfast": {
      "name": "Aveia com Frutas e Whey",
      "ingredients": [
        "80g aveia em flocos",
        "1 banana média",
        "30g whey protein",
        "200ml leite desnatado"
      ],
      "calories": 520,
      "protein": 35,
      "carbs": 65,
      "fat": 8
    },
    "morning_snack": {
      "name": "Mix de Castanhas",
      "ingredients": [
        "30g mix de castanhas",
        "1 maçã média"
      ],
      "calories": 280,
      "protein": 8,
      "carbs": 25,
      "fat": 18
    }
  },
  "supplements": [
    {
      "name": "Whey Protein",
      "dosage": "30g",
      "timing": "Pós-treino",
      "benefits": "Síntese proteica muscular"
    },
    {
      "name": "Creatina",
      "dosage": "5g",
      "timing": "Qualquer horário",
      "benefits": "Força e potência muscular"
    }
  ],
  "recommendations": [
    "Mantenha hidratação adequada (35ml/kg de peso corporal)",
    "Distribua as proteínas ao longo do dia",
    "Consuma carboidratos antes e após o treino"
  ]
}
```

#### POST /api/test-agent
Test the nutrition agent with sample data.

**Response:**
```json
{
  "message": "Agente de nutrição funcionando corretamente",
  "sample_calculation": {
    "bmr": 1850,
    "tdee": 2870,
    "target_calories": 3050,
    "protein": 165,
    "carbs": 380,
    "fat": 102
  }
}
```

---

### 🔄 Cycle Management

#### GET /api/cycles/status/{cycle_id}
Get cycle status.

**Response:**
```json
{
  "cycle_id": 1,
  "cycle_number": 1,
  "days_elapsed": 15,
  "days_remaining": 30,
  "progress_percentage": 33.3,
  "phase": "active",
  "start_date": "2024-08-19T00:00:00Z",
  "end_date": "2024-10-03T00:00:00Z",
  "status": "active"
}
```

#### GET /api/cycles/user/{user_id}/active
Get user's active cycle.

**Response:**
```json
{
  "cycle_id": 1,
  "cycle_number": 1,
  "days_elapsed": 15,
  "days_remaining": 30,
  "progress_percentage": 33.3,
  "phase": "active",
  "start_date": "2024-08-19T00:00:00Z",
  "end_date": "2024-10-03T00:00:00Z",
  "status": "active"
}
```

#### GET /api/cycles/check-renewals
Check cycles needing renewal.

**Response:**
```json
{
  "cycles_needing_renewal": [
    {
      "user_id": 1,
      "cycle_status": {
        "cycle_id": 1,
        "phase": "ending_soon",
        "days_remaining": 5
      },
      "needs_renewal": true
    }
  ],
  "total_count": 1
}
```

#### POST /api/cycles/complete/{cycle_id}
Complete a cycle.

**Request Body:**
```json
{
  "completion_notes": "Ciclo completado com sucesso. Usuário atingiu 78kg."
}
```

**Response:**
```json
{
  "message": "Ciclo completado com sucesso",
  "cycle_id": 1,
  "completion_date": "2024-10-03T00:00:00Z"
}
```

#### POST /api/cycles/start-new
Start a new cycle.

**Request Body:**
```json
{
  "user_id": 1,
  "anamnese_id": 2
}
```

**Response:**
```json
{
  "message": "Novo ciclo iniciado com sucesso",
  "cycle": {
    "id": 2,
    "user_id": 1,
    "cycle_number": 2,
    "daily_calories": 3100,
    "daily_protein": 170,
    "daily_carbs": 390,
    "daily_fat": 105,
    "start_date": "2024-10-04T00:00:00Z",
    "end_date": "2024-11-18T00:00:00Z",
    "status": "active"
  },
  "nutritional_needs": {
    "calories": 3100,
    "protein": 170,
    "carbs": 390,
    "fat": 105
  },
  "recommendations": [
    "Aumente gradualmente as calorias",
    "Mantenha foco em proteínas de qualidade"
  ]
}
```

#### GET /api/cycles/analyze/{cycle_id}
Analyze cycle progress.

**Response:**
```json
{
  "cycle_id": 1,
  "total_records": 15,
  "weight_change": 2.5,
  "fat_change": -1.2,
  "first_record_date": "2024-08-19T00:00:00Z",
  "last_record_date": "2024-09-02T00:00:00Z",
  "recommendations": [
    "Excelente! Você está ganhando peso conforme o objetivo.",
    "Redução no percentual de gordura detectada. Continue assim!"
  ]
}
```

#### GET /api/cycles/renewal-suggestions/{user_id}
Get renewal suggestions.

**Response:**
```json
{
  "previous_cycles_count": 1,
  "last_objective": "hipertrofia",
  "suggestions": [
    "Considere manter o foco em hipertrofia ou mudar para definição se atingiu o peso desejado.",
    "Você já completou múltiplos ciclos. Considere objetivos mais específicos.",
    "Atualize suas medidas e peso atual para um plano mais preciso.",
    "Revise suas preferências alimentares e restrições."
  ]
}
```

#### GET /api/cycles/notifications/{user_id}
Get cycle notifications.

**Response:**
```json
{
  "user_id": 1,
  "cycle_status": {
    "cycle_id": 1,
    "phase": "ending_soon",
    "days_remaining": 5
  },
  "notifications": [
    {
      "type": "cycle_ending",
      "message": "Seu ciclo termina em 5 dias. Prepare-se para uma nova anamnese.",
      "action_required": true
    }
  ]
}
```

#### GET /api/cycles/dashboard/{user_id}
Get complete cycle dashboard data.

**Response:**
```json
{
  "active_cycle": {
    "cycle_id": 1,
    "cycle_number": 1,
    "days_elapsed": 15,
    "days_remaining": 30,
    "progress_percentage": 33.3,
    "phase": "active"
  },
  "renewal_suggestions": {
    "suggestions": [
      "Considere manter o foco em hipertrofia",
      "Atualize suas medidas atuais"
    ]
  },
  "notifications": {
    "notifications": []
  },
  "progress_analysis": {
    "total_records": 15,
    "weight_change": 2.5,
    "recommendations": [
      "Excelente progresso no ganho de peso"
    ]
  }
}
```

#### GET /api/cycles/history/{user_id}
Get user's cycle history.

**Response:**
```json
{
  "cycles": [
    {
      "id": 2,
      "cycle_number": 2,
      "status": "active",
      "start_date": "2024-10-04T00:00:00Z",
      "end_date": "2024-11-18T00:00:00Z",
      "anamnese_summary": {
        "objetivo": "hipertrofia",
        "peso_inicial": 78.0,
        "meta_peso": 82.0
      },
      "status_info": {
        "phase": "active",
        "progress_percentage": 10.0
      }
    },
    {
      "id": 1,
      "cycle_number": 1,
      "status": "completed",
      "start_date": "2024-08-19T00:00:00Z",
      "end_date": "2024-10-03T00:00:00Z",
      "completion_date": "2024-10-03T00:00:00Z",
      "anamnese_summary": {
        "objetivo": "hipertrofia",
        "peso_inicial": 75.0,
        "meta_peso": 80.0
      }
    }
  ],
  "total_cycles": 2
}
```

#### POST /api/cycles/extend/{cycle_id}
Extend a cycle.

**Request Body:**
```json
{
  "additional_days": 15,
  "reason": "Usuário solicitou mais tempo para atingir objetivo"
}
```

**Response:**
```json
{
  "message": "Ciclo estendido por 15 dias",
  "new_end_date": "2024-11-03T00:00:00Z",
  "cycle": {
    "id": 1,
    "end_date": "2024-11-03T00:00:00Z",
    "extension_notes": "Usuário solicitou mais tempo para atingir objetivo"
  }
}
```

---

## 📊 Data Models

### User Model
```json
{
  "id": "integer",
  "name": "string",
  "email": "string",
  "created_at": "datetime",
  "last_login": "datetime"
}
```

### Anamnese Model
```json
{
  "id": "integer",
  "user_id": "integer",
  "nome": "string",
  "idade": "integer",
  "sexo": "string (masculino|feminino)",
  "peso": "float",
  "altura": "integer",
  "percentual_gordura": "float (optional)",
  "objetivo": "string (hipertrofia|definicao|performance|manutencao)",
  "meta_peso": "float",
  "prazo_desejado": "string",
  "restricoes_alimentares": "array",
  "alergias": "string",
  "numero_refeicoes": "integer",
  "orcamento_mensal": "float",
  "frequencia_treino": "string",
  "tipo_treino": "string",
  "duracao_sessao": "string",
  "horario_preferencial": "string",
  "experiencia_suplementos": "string",
  "suplementos_atuais": "string",
  "interesse_novos_suplementos": "string",
  "created_at": "datetime"
}
```

### NutritionCycle Model
```json
{
  "id": "integer",
  "user_id": "integer",
  "anamnese_id": "integer",
  "cycle_number": "integer",
  "daily_calories": "float",
  "daily_protein": "float",
  "daily_carbs": "float",
  "daily_fat": "float",
  "start_date": "datetime",
  "end_date": "datetime",
  "status": "string (active|completed|expired)",
  "completion_date": "datetime (optional)",
  "completion_notes": "string (optional)",
  "extension_notes": "string (optional)"
}
```

---

## ⚠️ Error Handling

### Error Response Format
```json
{
  "error": "Error message description",
  "code": "ERROR_CODE",
  "details": "Additional error details (optional)"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Unprocessable Entity
- `500` - Internal Server Error

### Example Error Responses

#### 400 Bad Request
```json
{
  "error": "Dados de entrada inválidos",
  "code": "INVALID_INPUT",
  "details": "Campo 'peso' é obrigatório"
}
```

#### 404 Not Found
```json
{
  "error": "Recurso não encontrado",
  "code": "NOT_FOUND",
  "details": "Usuário com ID 999 não existe"
}
```

#### 500 Internal Server Error
```json
{
  "error": "Erro interno do servidor",
  "code": "INTERNAL_ERROR",
  "details": "Falha na conexão com o banco de dados"
}
```

---

## 🔧 Rate Limiting

Currently not implemented. Will be added in Phase 1 with the following limits:

- **General API**: 1000 requests/hour per IP
- **AI Agent**: 10 requests/hour per user
- **Authentication**: 5 attempts/minute per IP

---

## 📝 Request/Response Examples

### Complete Anamnesis Flow

1. **Create User**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "senha123"
  }'
```

2. **Submit Anamnesis**
```bash
curl -X POST http://localhost:5000/api/anamnese \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "nome": "João Silva",
    "idade": 28,
    "sexo": "masculino",
    "peso": 75.0,
    "altura": 175,
    "objetivo": "hipertrofia",
    "meta_peso": 80.0
  }'
```

3. **Generate Nutrition Plan**
```bash
curl -X POST http://localhost:5000/api/generate-plan \
  -H "Content-Type: application/json" \
  -d '{
    "anamnese_id": 1
  }'
```

4. **Check Cycle Status**
```bash
curl -X GET http://localhost:5000/api/cycles/user/1/active
```

---

## 🚀 Future API Features

### Phase 1 Additions
- JWT Authentication endpoints
- User profile management
- Progress tracking endpoints
- Notification management

### Phase 2 Additions
- Social features API
- Recipe marketplace API
- Wearable device integration
- Advanced analytics endpoints

### Phase 3 Additions
- Professional dashboard API
- Payment and subscription API
- Multi-language support
- Advanced reporting API

---

## 📚 SDK and Libraries

### JavaScript/TypeScript SDK (Planned)
```javascript
import { NutriPerformanceAPI } from '@nutriperformance/sdk';

const api = new NutriPerformanceAPI({
  baseURL: 'https://api.nutriperformance.com',
  apiKey: 'your-api-key'
});

// Submit anamnesis
const anamnesis = await api.anamnesis.create({
  userId: 1,
  data: { /* anamnesis data */ }
});

// Generate plan
const plan = await api.nutrition.generatePlan(anamnesis.id);
```

### Python SDK (Planned)
```python
from nutriperformance import NutriPerformanceAPI

api = NutriPerformanceAPI(
    base_url='https://api.nutriperformance.com',
    api_key='your-api-key'
)

# Submit anamnesis
anamnesis = api.anamnesis.create(
    user_id=1,
    data={ # anamnesis data }
)

# Generate plan
plan = api.nutrition.generate_plan(anamnesis.id)
```

---

This API documentation will be continuously updated as new features are added and existing ones are enhanced.

