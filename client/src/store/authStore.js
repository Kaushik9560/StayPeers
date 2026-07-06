import { useAuth } from '../hooks/useAuth';

// Hook wrapper for auth state
export const useAuthStore = () => {
  return useAuth();
};
