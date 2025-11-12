import api from './api';
import { User, RegisterPayload } from '../types';

interface LoginResponse {
  access: string;
  refresh: string;
}

interface TokenResponse {
  access: string;
  refresh: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    try {
      const response = await api.post<TokenResponse>('/auth/token/', { email, password });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Login failed');
    }
  },

  register: async (userData: RegisterPayload): Promise<User> => {
    try {
      const response = await api.post<User>('/users/register/', userData);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.email) {
        throw new Error(error.response.data.email[0]);
      }
      throw new Error(error.response?.data?.detail || 'Registration failed');
    }
  },
};