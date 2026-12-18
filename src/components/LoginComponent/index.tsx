import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthProvider/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { NameCompany } from '../NameCompany';
import { pathRoutes } from '@/app/routes/paths';
import { isDemoMode } from '@/lib/demo';
import { PasswordField } from '../PasswordField';

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const auth = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // ✅ estado de loading

  async function onFinish(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); // ⬅️ ativa o spinner
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      await auth.authenticate(email, password);
      toast.success('Sucesso!');
      setTimeout(() => {
        navigate(pathRoutes.home);
      }, 1000);
    } catch {
      toast.error('Email ou senha incorreto');
      setLoading(false); // ⬅️ desativa o spinner
    }
  }

  return (
    <div
      className={cn(
        'flex flex-col gap-6 h-full justify-center items-center',
        className,
      )}
      {...props}
    >
      <Card className="w-4/12">
        <CardHeader>
          <CardTitle className="pb-5">
            <NameCompany />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onFinish}>
            {isDemoMode && (
              <p className="mb-4 rounded bg-amber-50 p-3 text-sm text-amber-900">
                Demo mode: sign in with any email and password.
              </p>
            )}
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <PasswordField forgot />
              <div className="flex flex-col gap-3">
                <Button
                  variant="default"
                  type="submit"
                  className="bg-[#646cff] flex justify-center items-center"
                  disabled={loading} // ⬅️ desativa botão enquanto carrega
                >
                  {loading ? (
                    <span className="loader w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    'Login'
                  )}
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Não tem uma conta ainda?{' '}
              <Link
                to={pathRoutes.register}
                className="underline underline-offset-4"
              >
                Registre-se
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
