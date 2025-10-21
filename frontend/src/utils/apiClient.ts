// API Client with JWT Authentication
// Axios interceptor for adding JWT tokens to requests

import { authService } from './authService';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const apiClient = {
  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = authService.getAccessToken();
    
    if (!token && !endpoint.includes('/auth/')) {
      console.error('No access token available, redirecting to login');
      authService.clearTokens();
      window.location.href = '/login';
      throw new Error('No authentication token');
    }
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

      if (response.status === 401) {
        console.error('401 Unauthorized - logging out');
        authService.clearTokens();
        window.location.href = '/login';
        throw new Error('Authentication failed - please login again');
      }

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        const errorObj = new Error(error.error || error.message || 'Request failed') as any;
        errorObj.response = { data: error };
        throw errorObj;
      }

      return response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  },

  async refreshToken(): Promise<boolean> {
    const refreshToken = authService.getRefreshToken();
    if (!refreshToken) return false;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (response.ok) {
        const { accessToken, refreshToken: newRefreshToken } = await response.json();
        authService.setTokens({ accessToken, refreshToken: newRefreshToken });
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  },

  get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  },

  post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  patch<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  },
};

export const authAPI = {
  login: (email: string, password: string) =>
    apiClient.post<{ accessToken: string; refreshToken: string; user: any }>('/auth/login', {
      email,
      password,
    }),

  register: (userData: { firstName: string; lastName: string; email: string; password: string }) =>
    apiClient.post<{ accessToken: string; refreshToken: string; user: any }>('/auth/register', userData),

  logout: () => apiClient.post('/auth/logout', {}),

  refreshToken: (refreshToken: string) =>
    apiClient.post<{ accessToken: string; refreshToken: string }>('/auth/refresh', { refreshToken }),

  forgotPassword: (email: string) =>
    apiClient.post('/auth/forgot-password', { email }),

  resetPassword: (token: string, newPassword: string) =>
    apiClient.post('/auth/reset-password', { token, newPassword }),

  changePassword: (currentPassword: string, newPassword: string) =>
    apiClient.post('/auth/change-password', { currentPassword, newPassword }),
};

export const userAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data: any) => apiClient.put('/users/profile', data),
};

export const gameAPI = {
  getQuestions: (difficulty: string, count: number) =>
    apiClient.get(`/questions?difficulty=${difficulty}&count=${count}`),
  
  submitScore: (gameData: any) =>
    apiClient.post('/scores', gameData),
  
  getLeaderboard: () =>
    apiClient.get('/scores/leaderboard'),
  
  getUserScores: () =>
    apiClient.get('/scores/user'),
};

export const settingsAPI = {
  getSettings: () => apiClient.get('/settings'),
  updateSettings: (data: any) => apiClient.put('/settings', data),
};

export const quizAPI = {
  getAllQuestions: (difficulty?: string) => {
    const params = difficulty && difficulty !== 'all' ? `?difficulty=${difficulty}` : '';
    return apiClient.get(`/questions${params}`);
  },
  getQuestion: (id: string) => apiClient.get(`/questions/${id}`),
  createQuestion: (data: any) => apiClient.post('/questions', data),
  updateQuestion: (id: string, data: any) => apiClient.put(`/questions/${id}`, data),
  deleteQuestion: (id: string) => apiClient.delete(`/questions/${id}`),
};
