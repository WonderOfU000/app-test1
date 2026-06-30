import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

function getStorage(preferPersistent) {
  return preferPersistent ? localStorage : sessionStorage;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const persistentUser = localStorage.getItem('gamelink_user');
    const persistentToken = localStorage.getItem('gamelink_token');
    const sessionUser = sessionStorage.getItem('gamelink_user');
    const sessionToken = sessionStorage.getItem('gamelink_token');

    const storedUser = persistentUser || sessionUser;
    const storedToken = persistentToken || sessionToken;

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }

    setLoading(false);
  }, []);

  const persistSession = (nextUser, nextToken, rememberMe) => {
    const storage = getStorage(rememberMe);
    storage.setItem('gamelink_user', JSON.stringify(nextUser));
    storage.setItem('gamelink_token', nextToken);

    const fallbackStorage = rememberMe ? sessionStorage : localStorage;
    fallbackStorage.removeItem('gamelink_user');
    fallbackStorage.removeItem('gamelink_token');
  };

  const login = async (credentials) => {
    const response = await authApi.login(credentials);
    const nextUser = response.user;
    const nextToken = response.token;

    persistSession(nextUser, nextToken, credentials.rememberMe);
    setUser(nextUser);
    setToken(nextToken);
    return response;
  };

  const register = async (payload) => {
    const response = await authApi.register(payload);
    const nextUser = response.user;
    const nextToken = response.token;

    persistSession(nextUser, nextToken, true);
    setUser(nextUser);
    setToken(nextToken);
    return response;
  };

  const logout = () => {
    localStorage.removeItem('gamelink_user');
    localStorage.removeItem('gamelink_token');
    sessionStorage.removeItem('gamelink_user');
    sessionStorage.removeItem('gamelink_token');
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout, isAuthenticated: Boolean(token) }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
