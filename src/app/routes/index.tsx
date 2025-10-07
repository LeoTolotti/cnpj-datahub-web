import { ProtectedLayout } from '@/components/ProtectedLayout';
import { Route, Routes } from 'react-router-dom';
import DashboardPage from '@/app/dashboard/page';
import LoginPage from '@/app/login/page';
import RegisterPage from '@/app/register/page';
import ForgotPage from '@/app/forgot/page';
import ConfigurationPage from '../configuration/page';

export const pathRoutes = {
  about: '/about',
  config: '/config',
  home: '/',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
};

const routes = {
  auth: [
    { path: pathRoutes.home, title: 'Home', component: <DashboardPage /> },
    {
      path: pathRoutes.about,
      title: 'Sobre',
      component: <h2>COMPONENTE ABOUT</h2>,
    },
    {
      path: pathRoutes.config,
      title: 'Configuração',
      component: <ConfigurationPage />,
    },
  ],
  public: [
    { path: pathRoutes.login, title: 'Login', component: <LoginPage /> },
    {
      path: pathRoutes.register,
      title: 'Registro',
      component: <RegisterPage />,
    },
    {
      path: pathRoutes.forgotPassword,
      title: 'Esqueci Minha Senha',
      component: <ForgotPage />,
    },
  ],
};

export function RoutesApp() {
  return (
    <Routes>
      {routes.auth.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={<ProtectedLayout>{route.component}</ProtectedLayout>}
        />
      ))}

      {routes.public.map((route) => (
        <Route key={route.path} path={route.path} element={route.component} />
      ))}
    </Routes>
  );
}
