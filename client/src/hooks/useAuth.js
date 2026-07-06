import { useAppState } from '../app/providers';

export const useAuth = () => {
  const {
    currentUser,
    isLoggedIn,
    login,
    logout,
    register,
    updateProfile
  } = useAppState();

  return {
    currentUser,
    isLoggedIn,
    login,
    logout,
    register,
    updateProfile
  };
};
