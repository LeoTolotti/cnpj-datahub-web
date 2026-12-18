import { pathRoutes } from '@/app/routes/paths';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';

export function PasswordField({ forgot = false, confirm = false }) {
  const [showPassword, setShowPassword] = useState(false);

  const type = confirm ? 'confirm-password' : 'password';
  const typeText = confirm ? 'Confirme o Password' : 'Password';

  return (
    <div className="grid gap-3 relative">
      <div className="flex items-center">
        <Label htmlFor={type}>{typeText}</Label>
        {forgot ? (
          <Link
            to={pathRoutes.forgotPassword}
            className="ml-auto text-sm underline-offset-4 hover:underline"
          >
            Esqueci a senha?
          </Link>
        ) : (
          ''
        )}
      </div>
      <div className="relative">
        <Input
          id={type}
          name={type}
          type={showPassword ? 'text' : 'password'}
          required
          className="pr-10"
        />
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}
