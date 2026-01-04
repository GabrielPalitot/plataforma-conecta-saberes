'use client';

import { createContext, useState, useEffect, ReactNode } from 'react';
import { usersApi } from '@/common/api-client';
import { getToken, removeToken } from '@/common/auth';
import { UserResponseDto } from '@/lib/generated-api';
import { useRouter } from 'next/navigation';
import { paths } from '@/common/paths';

interface AuthContextType {
  user: UserResponseDto | null;
  isLoading: boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      const token = getToken();

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await usersApi.usersControllerGetProfile();
        setUser(response.data.data);
      } catch (error) {
        console.error('Token inválido ou expirado.', error);
        removeToken();
        setUser(null);
        router.push(paths.login);
      }
      setIsLoading(false);
    };

    validateToken();
  }, []);

  const logout = () => {
    removeToken();
    setUser(null);
    router.push(paths.login);
  };

  const value = { user, isLoading, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
