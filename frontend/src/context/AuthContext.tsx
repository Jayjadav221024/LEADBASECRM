import React, { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client';
import type { User } from '../types';

type AuthCtx = { user: User | null; login: (email: string, password: string) => Promise<void>; register: (name: string, email: string, password: string) => Promise<void>; logout: () => void; };
const AuthContext = createContext<AuthCtx | null>(null);
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const save = (data: { token: string; user: User }) => { localStorage.setItem('token', data.token); localStorage.setItem('user', JSON.stringify(data.user)); setUser(data.user); };
  const login = async (email: string, password: string) => save((await api.post('/auth/login', { email, password })).data);
  const register = async (name: string, email: string, password: string) => save((await api.post('/auth/register', { name, email, password })).data);
  const logout = () => { localStorage.clear(); setUser(null); };
  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export const useAuth = () => { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used inside AuthProvider'); return ctx; };
