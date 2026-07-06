import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const AuthLayout = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  // Only redirect from login/register if already logged in
  // Don't redirect from the landing page (/) so it's always accessible
  const isAuthRoute = ['/login', '/register'].includes(location.pathname);
  
  if (isLoggedIn && isAuthRoute) {
    return <Navigate to="/feed" replace />;
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-app)',
        padding: '2.5rem 1rem'
      }}
    >
      <Outlet />
    </div>
  );
};

export default AuthLayout;
