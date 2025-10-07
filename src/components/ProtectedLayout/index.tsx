import { useAuth } from '@/context/AuthProvider/useAuth';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const ProtectedLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const auth = useAuth();
  const navigate = useNavigate();

  // Sempre chamamos useEffect
  useEffect(() => {
    if (!auth.loading && !auth.email) {
      navigate('/login');
    }
  }, [auth.loading, auth.email, navigate]);

  // Spinner enquanto carrega o usuário
  if (auth.loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="icon-loader-circle" />
      </div>
    );
  }

  // Enquanto redireciona ou não tem usuário, renderiza null
  if (!auth.email) return null;

  return <>{children}</>;
};
