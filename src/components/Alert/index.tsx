import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface AlertBoxProps {
  type: 'success' | 'warning' | 'destructive';
  message: string;
}

export function AlertBox({ type, message }: AlertBoxProps) {
  if (type === 'success') {
    return (
      <div className="grid w-full max-w-xl items-start gap-4">
        <Alert>
          <CheckCircle2Icon />
          <AlertTitle>Sucesso</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      </div>
    );
  }

  if (type === 'warning') {
    return (
      <div className="grid w-full max-w-xl items-start gap-4">
        <Alert>
          <PopcornIcon />
          <AlertTitle>Alerta</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      </div>
    );
  }

  if (type === 'destructive') {
    return (
      <div className="grid w-full max-w-xl items-start gap-4">
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>Erro</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return null; // caso o type seja inválido
}
