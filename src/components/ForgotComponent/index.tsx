import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { NameCompany } from '../NameCompany';
import { pathRoutes } from '@/app/routes/paths';
import { useState } from 'react';
import { ForgotRequest } from '@/services/forgot';

export function ForgotForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const [loading, setLoading] = useState(false);
  const [messageView, setMessageView] = useState(false);

  async function onFinish(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); // ⬅️ ativa o spinner
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    try {
      await ForgotRequest(email);
      toast.success('Sucesso!');
    } catch {
      toast.error('Erro no registro');
    } finally {
      setLoading(false);
      setMessageView(true);
      e.currentTarget.reset();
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
          <CardTitle>
            <p>Digite seu email para proseguir com a troca da senha</p>
          </CardTitle>
        </CardHeader>
        {!messageView ? (
          <CardContent>
            <form onSubmit={onFinish}>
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
                      'Enviar'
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
        ) : (
          <CardContent>
            <div className="mt-4 text-center text-sm">
              Se tiver uma conta com esse email, vai ser enviado uma um link
              para trocar a senha!
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
