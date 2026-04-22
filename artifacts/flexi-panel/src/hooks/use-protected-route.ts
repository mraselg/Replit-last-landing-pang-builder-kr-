import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from './use-auth';

export function useProtectedRoute(allowedRole?: 'admin' | 'user') {
  const [location, setLocation] = useLocation();
  const { user, token } = useAuth();

  useEffect(() => {
    if (!token || !user) {
      setLocation(`/login?redirect=${encodeURIComponent(location)}`);
      return;
    }

    if (allowedRole && user.role !== allowedRole) {
      if (user.role === 'admin') {
        setLocation('/admin');
      } else {
        setLocation('/dashboard');
      }
    }
  }, [user, token, location, setLocation, allowedRole]);

  return { user, token };
}
