import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { paths } from './common/paths';

const AUTH_TOKEN_COOKIE = 'conecta_saberes_auth_token';

const publicRoutes = [paths.login, paths.register, paths.forgot_password, paths.reset_password, paths.confirm_email];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_TOKEN_COOKIE)?.value;

  const isPublicRoute = publicRoutes.includes(pathname as (typeof publicRoutes)[number]);

  if (!isPublicRoute && !token) {
    return NextResponse.redirect(new URL(paths.login, request.url));
  }

  if (isPublicRoute && token) {
    if (pathname === '/') {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL(paths.dashboard, request.url));
  }


  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
