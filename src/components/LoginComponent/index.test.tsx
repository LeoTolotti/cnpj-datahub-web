import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { AuthProvider } from '@/context/AuthProvider';
import { getUserLocalStorage } from '@/context/AuthProvider/util';
import { server } from '@/test/setup';
import { LoginForm } from '.';

function renderLogin() {
  return render(
    <AuthProvider>
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    </AuthProvider>,
  );
}

async function fillAndSubmit() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Email'), 'ana@exemplo.com');
  await user.type(screen.getByLabelText('Password'), 'secret123');
  await user.click(screen.getByRole('button', { name: 'Login' }));
}

describe('LoginForm', () => {
  it('stores the session after a successful login', async () => {
    renderLogin();
    await fillAndSubmit();

    await waitFor(() =>
      expect(getUserLocalStorage()).toMatchObject({
        email: 'ana@exemplo.com',
        token: 'demo-token',
      }),
    );
  });

  it('keeps the user logged out when the API rejects the login', async () => {
    server.use(
      http.post('*/demo-api/login', () =>
        HttpResponse.json({ error: 'Invalid' }, { status: 401 }),
      ),
    );
    renderLogin();
    await fillAndSubmit();

    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Login' })).toBeEnabled(),
    );
    expect(getUserLocalStorage()).toBeNull();
  });
});
