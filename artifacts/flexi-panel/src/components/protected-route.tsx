import { ReactNode, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';

export function ProtectedRoute({ children, adminOnly = false }: { children: ReactNode; adminOnly?: boolean }) {
  const { user, token } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!token || !user) {
      setLocation('/login');
    } else if (adminOnly && user.role !== 'admin') {
      setLocation('/dashboard');
    }
  }, [token, user, adminOnly, setLocation]);

  if (!token || !user) return null;
  if (adminOnly && user.role !== 'admin') return null;
  return <>{children}</>;
}
