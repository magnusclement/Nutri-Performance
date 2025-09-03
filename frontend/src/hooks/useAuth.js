import { useState, useEffect, createContext, useContext } from 'react';
import apiService from '../services/api';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [currentCycle, setCurrentCycle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('nutricoach_user');
    const savedCycle = localStorage.getItem('nutricoach_current_cycle');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedCycle) {
      setCurrentCycle(JSON.parse(savedCycle));
    }
    
    setLoading(false);
  }, []);

  const login = async (userData) => {
    try {
      let userResponse;
      try {
        userResponse = await apiService.createUser(userData);
      } catch (error) {
        if (error.message.includes('já existe')) {
          const uniqueEmail = `${userData.email.split('@')[0]}_${Date.now()}@${userData.email.split('@')[1]}`;
          userResponse = await apiService.createUser({
            ...userData,
            email: uniqueEmail
          });
        } else {
          throw error;
        }
      }

      setUser(userResponse);
      localStorage.setItem('nutricoach_user', JSON.stringify(userResponse));

      const cycles = await apiService.getUserCycles(userResponse.id);
      if (cycles.length > 0) {
        const activeCycle = cycles.find(c => c.status === 'active') || cycles[0];
        setCurrentCycle(activeCycle);
        localStorage.setItem('nutricoach_current_cycle', JSON.stringify(activeCycle));
      }

      return userResponse;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentCycle(null);
    localStorage.removeItem('nutricoach_user');
    localStorage.removeItem('nutricoach_current_cycle');
  };

  const updateCurrentCycle = (cycle) => {
    setCurrentCycle(cycle);
    localStorage.setItem('nutricoach_current_cycle', JSON.stringify(cycle));
  };

  const value = {
    user,
    currentCycle,
    loading,
    login,
    logout,
    updateCurrentCycle,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

