import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import App from './App.tsx';
import { isDemoMode } from './lib/demo';

async function enableDemoApi() {
  if (!isDemoMode) return;
  const { worker } = await import('./mocks/browser');
  await worker.start({ quiet: true, onUnhandledFrame: 'bypass' });
}

enableDemoApi().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
