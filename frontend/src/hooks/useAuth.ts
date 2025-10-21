// Custom React Hook for Authentication
import { useState, useEffect } from 'react';
import { authService } from '../utils/authService';
import { authAPI } from '../utils/apiClient';
import { useNavigate } from 'react-router-dom';

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'user';
}

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    setIsLoading(true);
    const authenticated = authService.isAuthenticated();
    setIsAuthenticated(authenticated);

    if (authenticated) {
      const tokenData = authService.getCurrentUser();
      if (tokenData) {
        setCurrentUser({
          firstName: authService.getUserData()?.firstName || '',
          lastName: authService.getUserData()?.lastName || '',
          email: tokenData.email,
          role: tokenData.role,
        });
      }
    }
    setIsLoading(false);
  };

  const login = async (email: string, password: string): Promise<void> => {
    try {
      const response = await authAPI.login(email, password);
      authService.setTokens({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });
      
      const userData = {
        firstName: response.user.firstName,
        lastName: response.user.lastName,
        email: response.user.email,
        role: response.user.role,
      };
      authService.setUserData(userData);

      setCurrentUser(userData as UserProfile);
      setIsAuthenticated(true);
      navigate('/home');
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ): Promise<void> => {
    try {
      const response = await authAPI.register({ firstName, lastName, email, password });
      authService.setTokens({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });
      
      const userData = {
        firstName: response.user.firstName,
        lastName: response.user.lastName,
        email: response.user.email,
        role: response.user.role,
      };
      authService.setUserData(userData);

      setCurrentUser(userData);
      setIsAuthenticated(true);
      navigate('/home');
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await authAPI.logout();
      authService.clearTokens();
      setIsAuthenticated(false);
      setCurrentUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      authService.clearTokens();
      setIsAuthenticated(false);
      setCurrentUser(null);
      navigate('/login');
    }
  };

  const updateProfile = (updatedData: UserProfile): void => {
    
    setCurrentUser(updatedData);
    authService.setUserData(updatedData);
  };

  return {
    isAuthenticated,
    currentUser,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    checkAuth,
  };
};
