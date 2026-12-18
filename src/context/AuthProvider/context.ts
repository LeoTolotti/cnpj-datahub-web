import { createContext } from 'react';
import type { IContext } from './type';

export const AuthContext = createContext<IContext>({} as IContext);
