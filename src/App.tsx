import './App.css';
import { AuthProvider } from './context/AuthProvider';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { RoutesApp } from '@/app/routes';
import { isDemoMode } from '@/lib/demo';

function App() {
  return (
    <AuthProvider>
      {isDemoMode && (
        <div className="bg-amber-100 text-amber-900 text-center text-sm py-1">
          Demo mode: all companies and numbers are fictional
        </div>
      )}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <RoutesApp />
      </BrowserRouter>
      <Toaster />
    </AuthProvider>
  );
}

export default App;
