'use client';
import Cookies from 'js-cookie';

const AUTH_TOKEN_KEY = 'conecta_saberes_auth_token';

export const setToken = (token: string): void => {
  Cookies.set(AUTH_TOKEN_KEY, token, { expires: 1, path: '/' });
};

export const getToken = (): string | undefined => {
  return Cookies.get(AUTH_TOKEN_KEY);
};

export const removeToken = (): void => {
  Cookies.remove(AUTH_TOKEN_KEY, { path: '/' });
};
