import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/auth';
import { tokenStore } from '../api/client';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!tokenStore.get());

  const clear = useCallback(() => { tokenStore.clear(); setUser(null); }, []);

  useEffect(() => {
    if (!tokenStore.get()) return;
    authApi.me().then((r) => setUser(r.data)).catch(clear).finally(() => setLoading(false));
  }, [clear]);

  useEffect(() => {
    window.addEventListener('kumart:logout', clear);
    return () => window.removeEventListener('kumart:logout', clear);
  }, [clear]);

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    tokenStore.set(res.data.accessToken, res.data.refreshToken);
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = async () => {
    try { await authApi.logout(); } catch (e) { /* token may already be invalid */ }
    clear();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthed: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
