import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { NameCompany } from '../NameCompany';
import { pathRoutes } from '@/app/routes/paths';
import { PasswordField } from '../PasswordField';
import { useState } from 'react';
import { RegisterRequest } from '@/services/register';

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function onFinish(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); // ⬅️ ativa o spinner
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirm-password') as string;

    if (password !== confirmPassword)
      return toast.error('Passwords não são iguais');

    try {
      const response = await RegisterRequest({ name, email, password });

      if (!response) throw new Error('Falha no registro');

      toast.success('Sucesso!');
      setTimeout(() => {
        navigate(pathRoutes.login);
      }, 1000);
    } catch {
      toast.error('Erro no registro');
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
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Nome</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Digite seu nome..."
                  required
                />
              </div>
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
              <PasswordField />
              <PasswordField confirm />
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
                    'Registrar'
                  )}
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Ja tem conta?{' '}
              <Link
                to={pathRoutes.login}
                className="underline underline-offset-4"
              >
                Entrar
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
