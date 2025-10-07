import { createContext, useEffect, useState } from 'react';
import type { IAuthProvider, IContext, IUser } from './type';
import { getUserLocalStorage, LoginRequest, setUserLocalStorage } from './util';

export const AuthContext = createContext<IContext>({} as IContext);

export const AuthProvider = ({ children }: IAuthProvider) => {
  const [user, setUser] = useState<IUser | null>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getUserLocalStorage();
    if (user) {
      setUser(user);
    }
    setLoading(false);
  }, []);

  async function authenticate(email: string, password: string) {
    const response = await LoginRequest(email, password);
    if (!response?.token) {
      throw new Error('Usuário não encontrado');
    }

    const payload = {
      email,
      token: response?.token,
      name: response?.user?.name,
    };
    setUser(payload);
    setUserLocalStorage(payload);
  }

  function logout() {
    setUser(null);
    setUserLocalStorage(null);
  }

  return (
    <AuthContext.Provider value={{ ...user, authenticate, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
