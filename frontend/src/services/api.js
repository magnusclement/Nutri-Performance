const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Usuários
  async createUser(userData) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getUser(userId) {
    return this.request(`/users/${userId}`);
  }

  async getUserCycles(userId) {
    return this.request(`/users/${userId}/cycles`);
  }

  // Anamnese
  async createAnamnese(anamneseData) {
    return this.request('/anamnese', {
      method: 'POST',
      body: JSON.stringify(anamneseData),
    });
  }

  // Planos de Nutrição
  async generateNutritionPlan(anamneseId) {
    return this.request('/generate-plan', {
      method: 'POST',
      body: JSON.stringify({ anamnese_id: anamneseId }),
    });
  }

  async getCycle(cycleId) {
    return this.request(`/cycles/${cycleId}`);
  }

  async getMealPlan(cycleId, day) {
    return this.request(`/cycles/${cycleId}/meal-plan/${day}`);
  }

  async getAllMealPlans(cycleId) {
    return this.request(`/cycles/${cycleId}/meal-plans`);
  }

  // Progresso
  async recordProgress(progressData) {
    return this.request('/progress', {
      method: 'POST',
      body: JSON.stringify(progressData),
    });
  }

  async getCycleProgress(cycleId) {
    return this.request(`/cycles/${cycleId}/progress`);
  }

  async completeCycle(cycleId) {
    return this.request(`/cycles/${cycleId}/complete`, {
      method: 'POST',
    });
  }

  // Teste
  async testAgent() {
    return this.request('/test-agent', {
      method: 'POST',
    });
  }
}

export default new ApiService();

